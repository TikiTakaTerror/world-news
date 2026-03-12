import { BaseAdapter, RawPayload, NormalizedEntity } from '../types';

/**
 * SIPRI Placeholder Adapter
 *
 * SIPRI (Stockholm International Peace Research Institute) does not provide
 * a public API for programmatic access. This adapter serves as a placeholder
 * for manual data import or future API integration.
 *
 * Data can be obtained from:
 * - https://www.sipri.org/databases/milex (Military Expenditure)
 * - https://www.sipri.org/databases/armstransfers (Arms Transfers)
 *
 * To use: Import CSV/Excel data via the seed script or admin tools.
 */
export class SIPRIAdapter extends BaseAdapter {
    name = 'SIPRI';
    description = 'SIPRI — Military expenditure and arms transfer data (placeholder, requires manual import)';

    isConfigured(): boolean {
        // SIPRI does not have a public API; this is a manual-import placeholder
        return false;
    }

    async fetch(): Promise<RawPayload[]> {
        console.log('[SIPRI] No public API available. Use manual import scripts or seed data.');
        return [];
    }

    normalize(_raw: RawPayload[]): NormalizedEntity[] {
        return [];
    }
}

/**
 * Nuclear Estimate Placeholder Adapter
 *
 * Nuclear weapons estimates come from FAS (Federation of American Scientists)
 * and SIPRI Yearbook. There is no public API for these estimates.
 *
 * Data is sourced from:
 * - https://fas.org/issues/nuclear-weapons/
 * - SIPRI Yearbook (annual publication)
 *
 * To use: Import data via seed script or admin tools.
 */
export class NuclearEstimateAdapter extends BaseAdapter {
    name = 'NuclearEstimate';
    description = 'Nuclear weapons estimates from FAS/SIPRI (placeholder, requires manual import)';

    isConfigured(): boolean {
        return false;
    }

    async fetch(): Promise<RawPayload[]> {
        console.log('[NuclearEstimate] No public API available. Use manual import scripts or seed data.');
        return [];
    }

    normalize(_raw: RawPayload[]): NormalizedEntity[] {
        return [];
    }
}
