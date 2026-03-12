# Global Conflict Map

A production-ready web application for exploring active conflicts worldwide. Features an interactive world map, conflict tracking, multi-source news aggregation, country and military data with full source transparency.

![Dark theme, map-centric interface](docs/preview.png)

## Quick Start

### Prerequisites
- **Node.js** 18+ and npm
- **PostgreSQL** 14+ (or use Docker)
- Optional: Mapbox account for premium map tiles

### 1. Clone & Install

```bash
git clone <repo-url>
cd world-news
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your database URL and (optionally) API keys
```

### 3. Database Setup

```bash
# Start PostgreSQL then:
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Run Development Server

```bash
npm run dev
# Open http://localhost:3000
```

The app runs in **Demo Mode** by default (`NEXT_PUBLIC_DEMO_MODE=true`), using seed data — no external API keys required.

---

## Architecture

```
src/
├── app/                    # Next.js App Router pages & API routes
│   ├── api/
│   │   ├── conflicts/      # GET /api/conflicts, GET /api/conflicts/[id]
│   │   ├── countries/      # GET /api/countries
│   │   ├── ingestion/      # POST /api/ingestion/trigger
│   │   └── search/         # GET /api/search?q=
│   ├── methodology/        # Sources & Methodology page
│   └── page.tsx            # Home page (full-screen map)
├── components/
│   ├── conflict/           # ConflictDrawer (6-tab detail panel)
│   ├── home/               # LiveUpdatesPanel
│   ├── map/                # ConflictMap, MapLegend, MapControls
│   └── ui/                 # CertaintyBadge, TypeBadge, IntensityBadge
├── config/
│   └── sources.config.ts   # News source configuration (add/remove here)
├── lib/
│   ├── db.ts               # Prisma client singleton
│   ├── demo-data.ts        # Demo mode fallback data
│   └── ingestion/
│       ├── adapters/       # Source adapters (ACLED, UCDP, WorldBank, RSS, etc.)
│       ├── pipeline.ts     # Pipeline runner & orchestration
│       └── types.ts        # Adapter interface & types
└── types/
    └── index.ts            # Shared TypeScript types
```

### Key Design Decisions
- **Demo Mode**: App is fully functional with seed data; no external APIs needed to explore
- **Source Adapter Pattern**: Each data source has a dedicated adapter implementing a standard interface
- **Transparent Data**: Every metric shows source, date, and certainty label
- **No Fabricated Data**: Missing data shows explicit fallback UI
- **Multiple Perspectives**: Conflicting data from different sources is shown, not hidden

---

## Data Sources

| Source | Type | API Key Required | Status |
|--------|------|-----------------|--------|
| ACLED | Conflict events | ✅ Yes ([register](https://acleddata.com/register/)) | Adapter ready |
| UCDP | Conflict classification | ❌ No (public) | Adapter ready |
| World Bank | Country indicators | ❌ No (public) | Adapter ready |
| News RSS | Articles | ❌ No | Adapter ready |
| SIPRI | Military expenditure | ⚠️ Manual import | Placeholder |
| FAS/Nuclear | Nuclear estimates | ⚠️ Manual import | Placeholder |

---

## Running Ingestion

### CLI
```bash
# Check adapter status
npx tsx scripts/ingest.ts --status

# Run all configured adapters
npx tsx scripts/ingest.ts

# Run a specific adapter
npx tsx scripts/ingest.ts --adapter WorldBank
```

### API
```bash
# Trigger all adapters
curl -X POST http://localhost:3000/api/ingestion/trigger

# Trigger specific adapters
curl -X POST http://localhost:3000/api/ingestion/trigger \
  -H "Content-Type: application/json" \
  -d '{"adapters": ["UCDP", "WorldBank"]}'

# Check adapter statuses
curl http://localhost:3000/api/ingestion/trigger
```

---

## Configuring News Sources

Edit `src/config/sources.config.ts` to add or remove news sources:

```typescript
{
  id: 'new-source',
  name: 'New Source Name',
  country: 'US',
  url: 'https://example.com',
  rssUrl: 'https://example.com/rss.xml',
  enabled: true,
}
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` | ❌ | Mapbox GL token (falls back to CARTO dark tiles) |
| `ACLED_API_KEY` | ❌ | ACLED API key |
| `ACLED_EMAIL` | ❌ | ACLED registered email |
| `UCDP_API_BASE` | ❌ | UCDP API base URL (defaults to public) |
| `WORLD_BANK_API_BASE` | ❌ | World Bank API base URL (defaults to public) |
| `NEWS_API_KEY` | ❌ | Optional NewsAPI key for enrichment |
| `REDIS_URL` | ❌ | Redis URL for caching |
| `NEXT_PUBLIC_DEMO_MODE` | ❌ | Set to "true" for seed-data-only mode |

---

## API Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/conflicts` | GET | List conflicts (filter: intensity, status, search) |
| `/api/conflicts/[id]` | GET | Full conflict detail with events, articles, metrics |
| `/api/countries` | GET | List countries (filter: region) |
| `/api/search?q=` | GET | Search conflicts and countries |
| `/api/ingestion/trigger` | POST | Trigger ingestion pipeline |
| `/api/ingestion/trigger` | GET | List adapter statuses |

---

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS v4
- **Map**: Leaflet + CARTO dark tiles (Mapbox GL if token provided)
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Data Pipeline**: Custom adapter-based ingestion framework

---

## License

MIT
