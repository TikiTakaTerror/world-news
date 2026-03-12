import { BaseAdapter, RawPayload, NormalizedEntity } from '../types';

/**
 * UCDP (Uppsala Conflict Data Program) Adapter
 *
 * Fetches structured conflict data from the UCDP API.
 * Public API, no key required.
 *
 * API docs: https://ucdp.uu.se/apidocs/
 */
export class UCDPAdapter extends BaseAdapter {
    name = 'UCDP';
    description = 'Uppsala Conflict Data Program — structured conflict classification';

    private baseUrl = process.env.UCDP_API_BASE || 'https://ucdpapi.pcr.uu.se/api';

    isConfigured(): boolean {
        return true; // Public API
    }

    async fetch(): Promise<RawPayload[]> {
        const endpoints = [
            `${this.baseUrl}/gedevents/24.1?pagesize=100&page=0`,
            `${this.baseUrl}/ucdpprioconflict/24.1?pagesize=50`,
        ];

        const payloads: RawPayload[] = [];

        for (const endpoint of endpoints) {
            try {
                const response = await fetch(endpoint);
                if (!response.ok) {
                    console.warn(`UCDP endpoint ${endpoint} returned ${response.status}`);
                    continue;
                }
                const data = await response.json();
                payloads.push({
                    source: this.name,
                    endpoint,
                    data: data.Result || data,
                    fetchedAt: new Date(),
                });
            } catch (error) {
                console.warn(`UCDP fetch error for ${endpoint}:`, error);
            }
        }

        return payloads;
    }

    normalize(raw: RawPayload[]): NormalizedEntity[] {
        const entities: NormalizedEntity[] = [];

        for (const payload of raw) {
            const items = payload.data as Array<Record<string, unknown>>;
            if (!Array.isArray(items)) continue;

            for (const item of items) {
                // GED events
                if (item.date_start) {
                    entities.push({
                        type: 'conflict_event',
                        data: {
                            title: `${item.type_of_violence || 'Conflict event'} — ${item.country || 'Unknown location'}`,
                            description: item.source_article || null,
                            eventDate: item.date_start,
                            location: [item.adm_1, item.country].filter(Boolean).join(', '),
                            latitude: item.latitude || null,
                            longitude: item.longitude || null,
                            casualties: item.best || item.low || null,
                            source: `UCDP GED v${item.gw_version || '24.1'}`,
                            certainty: 'RESEARCH_ESTIMATE',
                            conflictId: item.conflict_new_id,
                            dyad: item.dyad_name,
                        },
                        source: this.name,
                        fetchedAt: payload.fetchedAt,
                    });
                }

                // PRIO conflicts
                if (item.conflict_id && !item.date_start) {
                    entities.push({
                        type: 'conflict',
                        data: {
                            name: item.conflict_name || item.side_a + ' vs ' + item.side_b,
                            type: mapUCDPType(item.type_of_conflict as number),
                            status: item.active_year ? 'ACTIVE' : 'HISTORICAL',
                            intensity: item.intensity_level === 2 ? 'HIGH' : 'MEDIUM',
                            startDate: item.start_date || item.start_date2,
                            sideA: item.side_a,
                            sideB: item.side_b,
                            location: item.location,
                            region: item.region,
                        },
                        source: this.name,
                        fetchedAt: payload.fetchedAt,
                    });
                }
            }
        }

        return entities;
    }
}

function mapUCDPType(type: number): string {
    switch (type) {
        case 1: return 'INTERSTATE';
        case 2: return 'INTRASTATE';
        case 3: return 'INTRASTATE'; // internationalized
        case 4: return 'INTERSTATE'; // extra-systemic
        default: return 'MIXED';
    }
}
