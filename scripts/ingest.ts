#!/usr/bin/env tsx
/**
 * Ingestion CLI Script
 *
 * Usage:
 *   npx tsx scripts/ingest.ts              # Run all configured adapters
 *   npx tsx scripts/ingest.ts --adapter ACLED  # Run specific adapter
 *   npx tsx scripts/ingest.ts --status     # Show adapter status
 */

import { runPipeline, listAdapterStatus } from '../src/lib/ingestion/pipeline';

async function main() {
    const args = process.argv.slice(2);

    if (args.includes('--status')) {
        console.log('\n📊 Adapter Status:\n');
        const statuses = listAdapterStatus();
        for (const s of statuses) {
            const icon = s.configured ? '✅' : '❌';
            console.log(`  ${icon} ${s.name.padEnd(20)} ${s.description}`);
        }
        console.log('');
        return;
    }

    const adapterIdx = args.indexOf('--adapter');
    const adapterNames = adapterIdx >= 0 ? [args[adapterIdx + 1]] : undefined;

    const result = await runPipeline(adapterNames);

    // Summary
    console.log('━'.repeat(50));
    console.log('Pipeline Summary:');
    console.log(`  Duration: ${result.completedAt.getTime() - result.startedAt.getTime()}ms`);
    console.log(`  Items found: ${result.totalItemsFound}`);
    console.log(`  Items processed: ${result.totalItemsProcessed}`);
    console.log(`  Success: ${result.successCount} | Failed: ${result.failureCount} | Skipped: ${result.skippedCount}`);
    console.log('━'.repeat(50));

    process.exit(result.failureCount > 0 ? 1 : 0);
}

main().catch((e) => {
    console.error('Fatal error:', e);
    process.exit(1);
});
