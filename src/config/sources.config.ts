export interface NewsSourceConfig {
  id: string;
  name: string;
  country: string;
  url: string;
  rssUrl?: string;
  logoUrl?: string;
  enabled: boolean;
}

/**
 * News source configuration — add or remove sources here.
 * This is the single source of truth for which news sources are active.
 */
export const NEWS_SOURCES: NewsSourceConfig[] = [
  {
    id: 'reuters',
    name: 'Reuters',
    country: 'UK',
    url: 'https://www.reuters.com',
    rssUrl: 'https://www.rss.reuters.com/news/world',
    enabled: true,
  },
  {
    id: 'ap',
    name: 'Associated Press',
    country: 'US',
    url: 'https://apnews.com',
    rssUrl: 'https://rsshub.app/apnews/topics/world-news',
    enabled: true,
  },
  {
    id: 'bbc',
    name: 'BBC News',
    country: 'UK',
    url: 'https://www.bbc.com/news',
    rssUrl: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    enabled: true,
  },
  {
    id: 'aljazeera',
    name: 'Al Jazeera',
    country: 'QA',
    url: 'https://www.aljazeera.com',
    rssUrl: 'https://www.aljazeera.com/xml/rss/all.xml',
    enabled: true,
  },
  {
    id: 'cnn',
    name: 'CNN',
    country: 'US',
    url: 'https://www.cnn.com',
    rssUrl: 'http://rss.cnn.com/rss/edition_world.rss',
    enabled: true,
  },
  {
    id: 'france24',
    name: 'France 24',
    country: 'FR',
    url: 'https://www.france24.com',
    rssUrl: 'https://www.france24.com/en/rss',
    enabled: true,
  },
  {
    id: 'dw',
    name: 'DW',
    country: 'DE',
    url: 'https://www.dw.com',
    rssUrl: 'https://rss.dw.com/rdf/rss-en-all',
    enabled: true,
  },
  {
    id: 'guardian',
    name: 'The Guardian',
    country: 'UK',
    url: 'https://www.theguardian.com',
    rssUrl: 'https://www.theguardian.com/world/rss',
    enabled: true,
  },
  {
    id: 'skynews',
    name: 'Sky News',
    country: 'UK',
    url: 'https://news.sky.com',
    rssUrl: 'https://feeds.skynews.com/feeds/rss/world.xml',
    enabled: true,
  },
];

/**
 * Get only enabled sources
 */
export function getEnabledSources(): NewsSourceConfig[] {
  return NEWS_SOURCES.filter((s) => s.enabled);
}
