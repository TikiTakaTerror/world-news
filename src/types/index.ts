// Re-export prisma enums for use across the app
export type {
    Country,
    Conflict,
    ConflictCountryLink,
    ConflictEvent,
    NewsSource,
    NewsArticle,
    ArticleConflictLink,
    CountryMetric,
    MilitaryMetric,
    SourceSnapshot,
    IngestionJob,
    IngestionLog,
} from '@prisma/client';

export {
    ConflictIntensity,
    ConflictStatus,
    ConflictType,
    ArticleType,
    CertaintyLabel,
} from '@prisma/client';

// ─── Frontend-facing types ───────────────────────────────────────────

export interface ConflictWithCountries {
    id: string;
    name: string;
    description: string | null;
    type: string;
    status: string;
    intensity: string;
    startDate: string | null;
    endDate: string | null;
    latitude: number | null;
    longitude: number | null;
    countries: { id: string; name: string; iso2: string; iso3: string; role: string | null }[];
}

export interface ConflictDetail extends ConflictWithCountries {
    events: ConflictEventSummary[];
    articles: ArticleSummary[];
    countryMetrics: MetricValue[];
    militaryMetrics: MilitaryMetricValue[];
}

export interface ConflictEventSummary {
    id: string;
    title: string;
    description: string | null;
    eventDate: string;
    location: string | null;
    casualties: number | null;
    source: string | null;
    certainty: string;
}

export interface ArticleSummary {
    id: string;
    title: string;
    summary: string | null;
    url: string;
    imageUrl: string | null;
    articleType: string;
    publishedAt: string | null;
    sourceCountry: string | null;
    confidenceScore: number | null;
    source: {
        id: string;
        name: string;
        slug: string;
    };
}

export interface MetricValue {
    id: string;
    metricName: string;
    value: number;
    unit: string;
    year: number | null;
    date: string | null;
    source: string;
    sourceUrl: string | null;
    certainty: string;
    lastUpdated: string | null;
    countryName?: string;
}

export interface MilitaryMetricValue extends MetricValue {
    methodologyNote: string | null;
}

export interface MapConflict {
    id: string;
    name: string;
    intensity: string;
    status: string;
    latitude: number;
    longitude: number;
    countryCodes: string[];
}

export interface LiveUpdate {
    id: string;
    type: 'article' | 'event';
    title: string;
    source?: string;
    timestamp: string;
    conflictId?: string;
    conflictName?: string;
}
