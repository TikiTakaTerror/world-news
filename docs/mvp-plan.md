# Phased MVP Plan

## Phase 1: Foundation (Current — v1.0)
✅ App scaffold with Next.js + TypeScript + Tailwind CSS
✅ Interactive world map with conflict markers (Leaflet)
✅ Conflict detail drawer with 6 tabs
✅ Demo mode with seed data for 15 active conflicts
✅ News source configuration system (9 sources)
✅ Prisma schema with 13 core tables
✅ Methodology & transparency page
✅ API routes for conflicts, countries, search
✅ Data ingestion pipeline with adapter architecture
✅ Source adapters: ACLED, UCDP, World Bank, News RSS
✅ Source transparency with certainty labels on all data

## Phase 2: Live Data Integration (v1.1)
- [ ] Configure ACLED API credentials and enable live ingestion
- [ ] Enable UCDP data sync
- [ ] Enable World Bank indicator refresh
- [ ] Set up RSS feed polling for news articles
- [ ] Build conflict-article matching (keyword/NLP-based)
- [ ] Add cron jobs for scheduled ingestion (hourly news, weekly events)
- [ ] Implement Redis caching for frequently accessed data
- [ ] Add ingestion status dashboard

## Phase 3: Enhanced UX (v1.2)
- [ ] Country-click on map (in addition to conflict markers)
- [ ] Conflict comparison view (side-by-side)
- [ ] Advanced search with full-text and date range
- [ ] Bookmarks / saved conflicts
- [ ] Share conflict view via URL
- [ ] Push notifications for major events (opt-in)
- [ ] Accessibility audit and improvements
- [ ] Performance optimization (lazy loading, virtualization)

## Phase 4: Data Depth (v1.3)
- [ ] Import SIPRI military expenditure data
- [ ] Import FAS nuclear weapons estimates
- [ ] Add humanitarian data (OCHA, UNHCR)
- [ ] Casualty tracking with source attribution
- [ ] Historical conflict data (pre-2020)
- [ ] Country profile pages with full indicator set
- [ ] Data export (CSV/JSON)

## Phase 5: Scale & Community (v2.0)
- [ ] User accounts and authentication
- [ ] User-submitted corrections/feedback mechanism
- [ ] API access for researchers
- [ ] Embed widget for journalists
- [ ] Internationalization (multi-language support)
- [ ] Mobile app (React Native or PWA)
- [ ] Admin panel for content management
- [ ] Monitoring, alerting, and uptime tracking
