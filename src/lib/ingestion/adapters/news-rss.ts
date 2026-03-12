import { BaseAdapter, RawPayload, NormalizedEntity } from '../types';
import { getEnabledSources } from '@/config/sources.config';

/**
 * News RSS Adapter
 *
 * Fetches articles from configured news source RSS feeds.
 * No API key required (uses public RSS feeds).
 */
export class NewsRSSAdapter extends BaseAdapter {
    name = 'NewsRSS';
    description = 'RSS-based news ingestion from configured news sources';

    isConfigured(): boolean {
        return getEnabledSources().some((s) => s.rssUrl);
    }

    async fetch(): Promise<RawPayload[]> {
        const sources = getEnabledSources().filter((s) => s.rssUrl);
        const payloads: RawPayload[] = [];

        for (const source of sources) {
            try {
                const response = await fetch(source.rssUrl!, {
                    headers: { 'User-Agent': 'GlobalConflictMap/1.0' },
                });
                if (!response.ok) {
                    console.warn(`RSS fetch failed for ${source.name}: ${response.status}`);
                    continue;
                }
                const text = await response.text();
                payloads.push({
                    source: source.id,
                    endpoint: source.rssUrl!,
                    data: { xml: text, sourceMeta: source },
                    fetchedAt: new Date(),
                });
            } catch (error) {
                console.warn(`RSS fetch error for ${source.name}:`, error);
            }
        }

        return payloads;
    }

    normalize(raw: RawPayload[]): NormalizedEntity[] {
        const entities: NormalizedEntity[] = [];

        for (const payload of raw) {
            const { xml, sourceMeta } = payload.data as { xml: string; sourceMeta: { id: string; name: string; country: string } };

            // Simple XML parsing for RSS items
            const items = extractRSSItems(xml);

            for (const item of items) {
                entities.push({
                    type: 'news_article',
                    data: {
                        sourceSlug: sourceMeta.id,
                        sourceName: sourceMeta.name,
                        sourceCountry: sourceMeta.country,
                        title: item.title,
                        summary: item.description,
                        url: item.link,
                        publishedAt: item.pubDate ? new Date(item.pubDate) : null,
                        articleType: 'REPORTING', // Default; could be enhanced with NLP classification
                        externalId: item.guid || item.link,
                    },
                    source: this.name,
                    fetchedAt: payload.fetchedAt,
                });
            }
        }

        return entities;
    }
}

interface RSSItem {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    guid: string;
}

function extractRSSItems(xml: string): RSSItem[] {
    const items: RSSItem[] = [];
    const itemRegex = /<item[^>]*>([\s\S]*?)<\/item>/gi;
    let match;

    while ((match = itemRegex.exec(xml)) !== null) {
        const content = match[1];
        items.push({
            title: extractTag(content, 'title'),
            link: extractTag(content, 'link'),
            description: stripHtml(extractTag(content, 'description')),
            pubDate: extractTag(content, 'pubDate'),
            guid: extractTag(content, 'guid') || extractTag(content, 'link'),
        });
    }

    return items;
}

function extractTag(content: string, tag: string): string {
    const regex = new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`, 'i');
    const match = regex.exec(content);
    return match ? match[1].trim() : '';
}

function stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').trim().substring(0, 500);
}
