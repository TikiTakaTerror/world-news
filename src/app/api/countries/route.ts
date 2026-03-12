import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const region = searchParams.get('region');

        const where: Record<string, unknown> = {};
        if (region) where.region = region;

        const countries = await prisma.country.findMany({
            where,
            include: {
                conflictLinks: {
                    include: { conflict: { select: { id: true, name: true, intensity: true } } },
                },
                _count: {
                    select: { countryMetrics: true, militaryMetrics: true },
                },
            },
            orderBy: { name: 'asc' },
        });

        return NextResponse.json({ data: countries, count: countries.length });
    } catch (error) {
        console.error('Error fetching countries:', error);
        return NextResponse.json(
            { error: 'Failed to fetch countries' },
            { status: 500 }
        );
    }
}
