import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const intensity = searchParams.get('intensity');
        const status = searchParams.get('status');
        const search = searchParams.get('search');

        const where: Record<string, unknown> = {};
        if (intensity) where.intensity = intensity;
        if (status) where.status = status;
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ];
        }

        const conflicts = await prisma.conflict.findMany({
            where,
            include: {
                countryLinks: {
                    include: { country: true },
                },
            },
            orderBy: { updatedAt: 'desc' },
        });

        const formatted = conflicts.map((c) => ({
            id: c.id,
            name: c.name,
            description: c.description,
            type: c.type,
            status: c.status,
            intensity: c.intensity,
            startDate: c.startDate?.toISOString() || null,
            endDate: c.endDate?.toISOString() || null,
            latitude: c.latitude,
            longitude: c.longitude,
            countries: c.countryLinks.map((cl) => ({
                id: cl.country.id,
                name: cl.country.name,
                iso2: cl.country.iso2,
                iso3: cl.country.iso3,
                role: cl.role,
            })),
        }));

        return NextResponse.json({ data: formatted, count: formatted.length });
    } catch (error) {
        console.error('Error fetching conflicts:', error);
        return NextResponse.json(
            { error: 'Failed to fetch conflicts', details: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        );
    }
}
