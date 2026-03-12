import { BaseAdapter, RawPayload, NormalizedEntity } from '../types';

/**
 * ACLED (Armed Conflict Location & Event Data) Adapter
 *
 * Fetches conflict event data from the ACLED API.
 * Requires ACLED_API_KEY and ACLED_EMAIL environment variables.
 *
 * Sign up at: https://acleddata.com/register/
 */
export class ACLEDAdapter extends BaseAdapter {
    name = 'ACLED';
    description = 'Armed Conflict Location & Event Data Project — conflict events and locations';

    private apiKey = process.env.ACLED_API_KEY || '';
    private email = process.env.ACLED_EMAIL || '';
    private baseUrl = 'https://api.acleddata.com/acled/read';

    isConfigured(): boolean {
        return Boolean(this.apiKey && this.email);
    }

    async fetch(): Promise<RawPayload[]> {
        const params = new URLSearchParams({
            key: this.apiKey,
            email: this.email,
            limit: '500',
            // Fetch events from last 30 days
            event_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            event_date_where: '>=',
        });

        const response = await fetch(`${this.baseUrl}?${params}`);
        if (!response.ok) {
            throw new Error(`ACLED API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        return [{
            source: this.name,
            endpoint: this.baseUrl,
            data: data.data || [],
            fetchedAt: new Date(),
        }];
    }

    normalize(raw: RawPayload[]): NormalizedEntity[] {
        const entities: NormalizedEntity[] = [];

        for (const payload of raw) {
            const events = payload.data as Array<Record<string, unknown>>;
            if (!Array.isArray(events)) continue;

            for (const event of events) {
                entities.push({
                    type: 'conflict_event',
                    data: {
                        title: event.notes || event.event_type || 'Untitled event',
                        description: event.notes,
                        eventDate: event.event_date,
                        location: [event.location, event.admin1, event.country].filter(Boolean).join(', '),
                        latitude: parseFloat(event.latitude as string) || null,
                        longitude: parseFloat(event.longitude as string) || null,
                        casualties: parseInt(event.fatalities as string) || null,
                        source: `ACLED (${event.source || 'unspecified'})`,
                        sourceUrl: null,
                        certainty: 'RESEARCH_ESTIMATE',
                        country: event.country,
                        iso3: event.iso3 || event.iso,
                        eventType: event.event_type,
                        subEventType: event.sub_event_type,
                    },
                    source: this.name,
                    fetchedAt: payload.fetchedAt,
                });
            }
        }

        return entities;
    }
}
