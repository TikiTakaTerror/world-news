import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q') || '';

        if (query.length < 2) {
            return NextResponse.json({ conflicts: [], countries: [] });
        }

        const [conflicts, countries] = await Promise.all([
            prisma.conflict.findMany({
                where: { name: { contains: query, mode: 'insensitive' } },
                select: { id: true, name: true, intensity: true, status: true, latitude: true, longitude: true },
                take: 5,
            }),
            prisma.country.findMany({
                where: {
                    OR: [
                        { name: { contains: query, mode: 'insensitive' } },
                        { iso2: { equals: query.toUpperCase() } },
                        { iso3: { equals: query.toUpperCase() } },
                    ],
                },
                select: { id: true, name: true, iso2: true, region: true },
                take: 5,
            }),
        ]);

        return NextResponse.json({ conflicts, countries });
    } catch (error) {
        console.error('Error in search:', error);
        return NextResponse.json(
            { error: 'Search failed', details: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        );
    }
}
