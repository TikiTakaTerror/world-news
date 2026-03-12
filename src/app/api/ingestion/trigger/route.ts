import { NextResponse } from 'next/server';
import { runPipeline, listAdapterStatus } from '@/lib/ingestion/pipeline';

/**
 * POST /api/ingestion/trigger
 * Manually trigger the ingestion pipeline.
 * Body: { adapters?: string[] } — optional list of adapter names to run
 */
export async function POST(request: Request) {
    try {
        const body = await request.json().catch(() => ({}));
        const adapterNames = body.adapters as string[] | undefined;

        const result = await runPipeline(adapterNames);

        return NextResponse.json({
            success: true,
            data: {
                startedAt: result.startedAt.toISOString(),
                completedAt: result.completedAt.toISOString(),
                durationMs: result.completedAt.getTime() - result.startedAt.getTime(),
                totalItemsFound: result.totalItemsFound,
                totalItemsProcessed: result.totalItemsProcessed,
                successCount: result.successCount,
                failureCount: result.failureCount,
                skippedCount: result.skippedCount,
                adapters: result.results.map((r) => ({
                    source: r.source,
                    success: r.success,
                    itemsFound: r.itemsFound,
                    itemsProcessed: r.itemsProcessed,
                    errors: r.errors,
                })),
            },
        });
    } catch (error) {
        console.error('Ingestion trigger error:', error);
        return NextResponse.json(
            { error: 'Ingestion failed', details: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        );
    }
}

/**
 * GET /api/ingestion/trigger
 * List adapter statuses.
 */
export async function GET() {
    try {
        const adapters = listAdapterStatus();
        return NextResponse.json({ adapters });
    } catch (error) {
        console.error('Error listing adapters:', error);
        return NextResponse.json({ error: 'Failed to list adapters' }, { status: 500 });
    }
}
