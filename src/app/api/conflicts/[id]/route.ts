import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const conflict = await prisma.conflict.findUnique({
            where: { id },
            include: {
                countryLinks: {
                    include: {
                        country: {
                            include: {
                                countryMetrics: true,
                                militaryMetrics: true,
                            },
                        },
                    },
                },
                events: {
                    orderBy: { eventDate: 'desc' },
                    take: 50,
                },
                articleLinks: {
                    include: {
                        article: {
                            include: { source: true },
                        },
                    },
                    orderBy: { article: { publishedAt: 'desc' } },
                    take: 50,
                },
            },
        });

        if (!conflict) {
            return NextResponse.json({ error: 'Conflict not found' }, { status: 404 });
        }

        const formatted = {
            id: conflict.id,
            name: conflict.name,
            description: conflict.description,
            type: conflict.type,
            status: conflict.status,
            intensity: conflict.intensity,
            startDate: conflict.startDate?.toISOString() || null,
            endDate: conflict.endDate?.toISOString() || null,
            latitude: conflict.latitude,
            longitude: conflict.longitude,
            countries: conflict.countryLinks.map((cl) => ({
                id: cl.country.id,
                name: cl.country.name,
                iso2: cl.country.iso2,
                iso3: cl.country.iso3,
                role: cl.role,
            })),
            events: conflict.events.map((e) => ({
                id: e.id,
                title: e.title,
                description: e.description,
                eventDate: e.eventDate.toISOString(),
                location: e.location,
                casualties: e.casualties,
                source: e.source,
                certainty: e.certainty,
            })),
            articles: conflict.articleLinks.map((al) => ({
                id: al.article.id,
                title: al.article.title,
                summary: al.article.summary,
                url: al.article.url,
                imageUrl: al.article.imageUrl,
                articleType: al.article.articleType,
                publishedAt: al.article.publishedAt?.toISOString() || null,
                sourceCountry: al.article.sourceCountry,
                confidenceScore: al.article.confidenceScore,
                source: {
                    id: al.article.source.id,
                    name: al.article.source.name,
                    slug: al.article.source.slug,
                },
            })),
            countryMetrics: conflict.countryLinks.flatMap((cl) =>
                cl.country.countryMetrics.map((m) => ({
                    id: m.id,
                    metricName: m.metricName,
                    value: m.value,
                    unit: m.unit,
                    year: m.year,
                    date: m.date?.toISOString() || null,
                    source: m.source,
                    sourceUrl: m.sourceUrl,
                    certainty: m.certainty,
                    lastUpdated: m.lastUpdated?.toISOString() || null,
                    countryName: cl.country.name,
                }))
            ),
            militaryMetrics: conflict.countryLinks.flatMap((cl) =>
                cl.country.militaryMetrics.map((m) => ({
                    id: m.id,
                    metricName: m.metricName,
                    value: m.value,
                    unit: m.unit,
                    year: m.year,
                    date: m.date?.toISOString() || null,
                    source: m.source,
                    sourceUrl: m.sourceUrl,
                    certainty: m.certainty,
                    methodologyNote: m.methodologyNote,
                    lastUpdated: m.lastUpdated?.toISOString() || null,
                    countryName: cl.country.name,
                }))
            ),
        };

        return NextResponse.json({ data: formatted });
    } catch (error) {
        console.error('Error fetching conflict detail:', error);
        return NextResponse.json(
            { error: 'Failed to fetch conflict', details: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        );
    }
}
