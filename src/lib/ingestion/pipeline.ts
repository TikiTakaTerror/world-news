import { SourceAdapter, AdapterResult } from './types';
import { ACLEDAdapter } from './adapters/acled';
import { UCDPAdapter } from './adapters/ucdp';
import { WorldBankAdapter } from './adapters/worldbank';
import { NewsRSSAdapter } from './adapters/news-rss';
import { SIPRIAdapter, NuclearEstimateAdapter } from './adapters/placeholders';

/**
 * Ingestion Pipeline Runner
 *
 * Orchestrates the execution of all configured source adapters,
 * handles logging, and provides a summary of results.
 */

// Registry of all available adapters
export function getAdapters(): SourceAdapter[] {
    return [
        new ACLEDAdapter(),
        new UCDPAdapter(),
        new WorldBankAdapter(),
        new NewsRSSAdapter(),
        new SIPRIAdapter(),
        new NuclearEstimateAdapter(),
    ];
}

export interface PipelineResult {
    startedAt: Date;
    completedAt: Date;
    results: AdapterResult[];
    totalItemsFound: number;
    totalItemsProcessed: number;
    successCount: number;
    failureCount: number;
    skippedCount: number;
}

/**
 * Run the full ingestion pipeline
 */
export async function runPipeline(adapterNames?: string[]): Promise<PipelineResult> {
    const startedAt = new Date();
    const adapters = getAdapters();

    // Filter to specific adapters if requested
    const toRun = adapterNames
        ? adapters.filter((a) => adapterNames.includes(a.name))
        : adapters;

    console.log(`\n🔄 Starting ingestion pipeline with ${toRun.length} adapters...\n`);

    const results: AdapterResult[] = [];
    let successCount = 0;
    let failureCount = 0;
    let skippedCount = 0;

    for (const adapter of toRun) {
        console.log(`📡 Running ${adapter.name}...`);

        if (!adapter.isConfigured()) {
            console.log(`  ⏭️  Skipped (not configured)`);
            skippedCount++;
            results.push({
                success: false,
                source: adapter.name,
                rawPayloads: [],
                normalized: [],
                errors: ['Not configured'],
                itemsFound: 0,
                itemsProcessed: 0,
            });
            continue;
        }

        try {
            const result = await adapter.run();
            results.push(result);

            if (result.success) {
                console.log(`  ✅ ${result.itemsFound} items found, ${result.itemsProcessed} processed`);
                successCount++;
            } else {
                console.log(`  ❌ Failed: ${result.errors.join(', ')}`);
                failureCount++;
            }
        } catch (error) {
            console.log(`  ❌ Error: ${error instanceof Error ? error.message : 'Unknown'}`);
            failureCount++;
            results.push({
                success: false,
                source: adapter.name,
                rawPayloads: [],
                normalized: [],
                errors: [error instanceof Error ? error.message : 'Unknown error'],
                itemsFound: 0,
                itemsProcessed: 0,
            });
        }
    }

    const completedAt = new Date();
    const pipeline: PipelineResult = {
        startedAt,
        completedAt,
        results,
        totalItemsFound: results.reduce((s, r) => s + r.itemsFound, 0),
        totalItemsProcessed: results.reduce((s, r) => s + r.itemsProcessed, 0),
        successCount,
        failureCount,
        skippedCount,
    };

    console.log(`\n📊 Pipeline complete in ${completedAt.getTime() - startedAt.getTime()}ms`);
    console.log(`   ✅ ${successCount} succeeded | ❌ ${failureCount} failed | ⏭️  ${skippedCount} skipped`);
    console.log(`   📦 ${pipeline.totalItemsFound} items found, ${pipeline.totalItemsProcessed} processed\n`);

    return pipeline;
}

/**
 * List adapter status (for admin/debug)
 */
export function listAdapterStatus(): { name: string; description: string; configured: boolean }[] {
    return getAdapters().map((a) => ({
        name: a.name,
        description: a.description,
        configured: a.isConfigured(),
    }));
}
