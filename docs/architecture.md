# Architecture Overview

## System Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Frontend (Next.js)                          │
│                                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐    │
│  │  Interactive  │  │   Conflict   │  │   Methodology Page     │    │
│  │  World Map    │  │   Drawer     │  │   (Sources, Labels)    │    │
│  │  (Leaflet)    │  │   (6 tabs)   │  │                        │    │
│  └──────┬───────┘  └──────┬───────┘  └────────────────────────┘    │
│         │                 │                                         │
│         ├─────── Demo Data (client-side) ──────┤                   │
│         │                 │                     │                   │
│         └─────── API Routes ────────────────────┘                   │
└─────────┬───────────────────────────────────────────────────────────┘
          │
┌─────────┴───────────────────────────────────────────────────────────┐
│                         API Layer (Next.js Routes)                   │
│                                                                     │
│  /api/conflicts    /api/countries    /api/search    /api/ingestion  │
└─────────┬───────────────────────────────────────────────────────────┘
          │
┌─────────┴───────────────────────────────────────────────────────────┐
│                         Data Layer (Prisma + PostgreSQL)              │
│                                                                     │
│  countries │ conflicts │ news_articles │ conflict_events │ metrics  │
│  source_snapshots │ ingestion_jobs │ ingestion_logs                 │
└─────────┬───────────────────────────────────────────────────────────┘
          │
┌─────────┴───────────────────────────────────────────────────────────┐
│                         Ingestion Pipeline                           │
│                                                                     │
│  ┌─────────┐  ┌──────┐  ┌───────────┐  ┌─────────┐  ┌──────────┐ │
│  │  ACLED   │  │ UCDP │  │ WorldBank │  │ NewsRSS │  │ Placehol │ │
│  │ Adapter  │  │ Adapt│  │  Adapter  │  │ Adapter │  │ ders     │ │
│  └────┬────┘  └──┬───┘  └────┬──────┘  └────┬────┘  └──────────┘ │
│       │          │           │              │                      │
│       └──────────┴───────────┴──────────────┘                      │
│                              │                                      │
│                    Pipeline Runner                                   │
│                  (fetch → normalize → store)                        │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow

1. **Ingestion**: Source adapters fetch raw data from external APIs (ACLED, UCDP, World Bank, RSS feeds)
2. **Normalization**: Raw payloads are transformed into standardized entities (conflicts, events, articles, metrics)
3. **Storage**: Normalized data is stored in PostgreSQL via Prisma. Raw payloads are preserved in `source_snapshots` for traceability
4. **API Layer**: Next.js API routes query the database and serve formatted responses
5. **Frontend**: React components render the data with full source attribution and certainty labels

## Key Principles

- **Separation of concerns**: Ingestion is fully separate from presentation
- **Source traceability**: Raw payloads stored for audit
- **Graceful degradation**: Demo mode works without any API keys
- **Extensibility**: New sources added by implementing the `SourceAdapter` interface
- **Transparency**: Every data point carries source, date, and certainty metadata
