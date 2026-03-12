import { BaseAdapter, RawPayload, NormalizedEntity } from '../types';

/**
 * World Bank Adapter
 *
 * Fetches country indicators from the World Bank Open Data API.
 * Public API, no key required.
 *
 * API docs: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
 */
export class WorldBankAdapter extends BaseAdapter {
    name = 'WorldBank';
    description = 'World Bank Open Data — country development indicators';

    private baseUrl = process.env.WORLD_BANK_API_BASE || 'https://api.worldbank.org/v2';

    // Key indicators to fetch
    private indicators = [
        { code: 'SP.POP.TOTL', name: 'population', unit: 'people' },
        { code: 'NY.GDP.MKTP.CD', name: 'gdp', unit: 'USD' },
        { code: 'FP.CPI.TOTL.ZG', name: 'inflation', unit: '%' },
        { code: 'SM.POP.REFG', name: 'refugees_hosted', unit: 'people' },
        { code: 'SM.POP.REFG.OR', name: 'refugees_origin', unit: 'people' },
    ];

    // Countries of interest
    private countryCodes = ['UA', 'RU', 'IL', 'PS', 'SY', 'YE', 'ET', 'SD', 'SO', 'MM', 'AF', 'CD', 'NG', 'IQ', 'ML', 'BF', 'LB', 'CO', 'LY', 'MZ'];

    isConfigured(): boolean {
        return true; // Public API
    }

    async fetch(): Promise<RawPayload[]> {
        const payloads: RawPayload[] = [];
        const countries = this.countryCodes.join(';');

        for (const indicator of this.indicators) {
            try {
                const url = `${this.baseUrl}/country/${countries}/indicator/${indicator.code}?format=json&date=2020:2024&per_page=500`;
                const response = await fetch(url);
                if (!response.ok) continue;

                const data = await response.json();
                if (Array.isArray(data) && data.length > 1) {
                    payloads.push({
                        source: this.name,
                        endpoint: url,
                        data: {
                            indicator: indicator,
                            values: data[1] || [],
                        },
                        fetchedAt: new Date(),
                    });
                }
            } catch (error) {
                console.warn(`World Bank fetch error for ${indicator.code}:`, error);
            }
        }

        return payloads;
    }

    normalize(raw: RawPayload[]): NormalizedEntity[] {
        const entities: NormalizedEntity[] = [];

        for (const payload of raw) {
            const { indicator, values } = payload.data as {
                indicator: { code: string; name: string; unit: string };
                values: Array<Record<string, unknown>>;
            };

            if (!Array.isArray(values)) continue;

            // Group by country and take most recent non-null value
            const byCountry = new Map<string, Record<string, unknown>>();
            for (const v of values) {
                if (v.value === null) continue;
                const countryId = (v.countryiso3code || (v.country as Record<string, string>)?.id) as string;
                if (!byCountry.has(countryId) || ((v.date as number) > ((byCountry.get(countryId)!.date as number) || 0))) {
                    byCountry.set(countryId, v);
                }
            }

            for (const [countryIso3, value] of byCountry) {
                entities.push({
                    type: 'country_metric',
                    data: {
                        countryIso3: countryIso3,
                        countryName: (value.country as Record<string, string>)?.value || countryIso3,
                        metricName: indicator.name,
                        value: value.value,
                        unit: indicator.unit,
                        year: parseInt(value.date as string) || null,
                        source: 'World Bank',
                        sourceUrl: `https://data.worldbank.org/indicator/${indicator.code}`,
                        certainty: 'OFFICIAL',
                    },
                    source: this.name,
                    fetchedAt: payload.fetchedAt,
                });
            }
        }

        return entities;
    }
}
