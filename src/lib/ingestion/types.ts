/**
 * Source Adapter Interface
 *
 * All data ingestion adapters implement this interface.
 * Each adapter handles fetching from one external source,
 * normalizing the data, and returning structured results.
 */

export interface RawPayload {
    source: string;
    endpoint: string;
    data: unknown;
    fetchedAt: Date;
}

export interface NormalizedEntity {
    type: 'conflict_event' | 'news_article' | 'country_metric' | 'military_metric' | 'conflict';
    data: Record<string, unknown>;
    source: string;
    fetchedAt: Date;
}

export interface AdapterResult {
    success: boolean;
    source: string;
    rawPayloads: RawPayload[];
    normalized: NormalizedEntity[];
    errors: string[];
    itemsFound: number;
    itemsProcessed: number;
}

export interface SourceAdapter {
    /** Unique identifier for this adapter */
    name: string;

    /** Human-readable description */
    description: string;

    /** Whether this adapter is ready to run (has required credentials etc.) */
    isConfigured(): boolean;

    /** Fetch raw data from the external source */
    fetch(): Promise<RawPayload[]>;

    /** Normalize raw payloads into structured entities */
    normalize(raw: RawPayload[]): NormalizedEntity[];

    /** Run the full fetch + normalize pipeline */
    run(): Promise<AdapterResult>;
}

/**
 * Base adapter class with common functionality
 */
export abstract class BaseAdapter implements SourceAdapter {
    abstract name: string;
    abstract description: string;

    abstract isConfigured(): boolean;
    abstract fetch(): Promise<RawPayload[]>;
    abstract normalize(raw: RawPayload[]): NormalizedEntity[];

    async run(): Promise<AdapterResult> {
        const errors: string[] = [];

        if (!this.isConfigured()) {
            return {
                success: false,
                source: this.name,
                rawPayloads: [],
                normalized: [],
                errors: [`${this.name} adapter is not configured. Check environment variables.`],
                itemsFound: 0,
                itemsProcessed: 0,
            };
        }

        try {
            const raw = await this.fetch();
            const normalized = this.normalize(raw);

            return {
                success: true,
                source: this.name,
                rawPayloads: raw,
                normalized,
                errors,
                itemsFound: raw.reduce((sum, r) => sum + (Array.isArray(r.data) ? (r.data as unknown[]).length : 1), 0),
                itemsProcessed: normalized.length,
            };
        } catch (error) {
            return {
                success: false,
                source: this.name,
                rawPayloads: [],
                normalized: [],
                errors: [error instanceof Error ? error.message : 'Unknown error'],
                itemsFound: 0,
                itemsProcessed: 0,
            };
        }
    }
}
