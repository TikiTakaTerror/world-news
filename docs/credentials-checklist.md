# Credentials & API Signup Checklist

## ✅ Works Immediately (No Signup Required)

| Item | Notes |
|------|-------|
| Demo mode (seed data) | Full app runs with `NEXT_PUBLIC_DEMO_MODE=true` |
| UCDP API | Public API, no registration needed |
| World Bank API | Public API, no registration needed |
| News RSS feeds | Public RSS feeds from 9 configured sources |
| CARTO dark map tiles | Free, no token required (Leaflet fallback) |

## ⚠️ Requires Manual Signup

### ACLED (Armed Conflict Location & Event Data)
- **Sign up**: https://acleddata.com/register/
- **Process**: Register with email, receive API key within 1-2 business days
- **Cost**: Free for research/non-commercial use
- **Env vars**: `ACLED_API_KEY`, `ACLED_EMAIL`
- **Used for**: Conflict event data, locations, casualty estimates

### Mapbox (Optional — Premium Map Tiles)
- **Sign up**: https://account.mapbox.com/auth/signup/
- **Process**: Instant registration
- **Cost**: Free tier up to 50k map loads/month, then pay-as-you-go
- **Env var**: `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`
- **Used for**: Premium dark map tiles (falls back to CARTO if not set)

### NewsAPI (Optional — Enriched News)
- **Sign up**: https://newsapi.org/register
- **Process**: Instant registration
- **Cost**: Free for development (100 requests/day), paid for production
- **Env var**: `NEWS_API_KEY`
- **Used for**: Supplementary news article data

## 🔧 Requires Manual Data Import

### SIPRI (Military Expenditure)
- **Data source**: https://www.sipri.org/databases/milex
- **Process**: Download CSV/Excel from SIPRI website, import via seed script
- **Cost**: Free to access published data
- **Used for**: Military expenditure figures

### FAS Nuclear Estimates
- **Data source**: https://fas.org/issues/nuclear-weapons/
- **Process**: Manual data entry based on published reports
- **Cost**: Free to access published estimates
- **Used for**: Nuclear weapons inventory estimates

### IISS Military Balance
- **Data source**: https://www.iiss.org/publications/the-military-balance
- **Process**: Subscription required for full data, manual entry for key figures
- **Cost**: Paid subscription for complete database access
- **Used for**: Military personnel, force structure data

## Environment Variables Summary

```bash
# ─── Required ───
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/conflict_map

# ─── Optional — Map ───
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=    # Premium map tiles

# ─── Optional — Data Sources ───
ACLED_API_KEY=                       # ACLED conflict events
ACLED_EMAIL=                         # ACLED registered email
NEWS_API_KEY=                        # NewsAPI enrichment

# ─── Optional — Infrastructure ───
REDIS_URL=                           # Response caching

# ─── App Config ───
NEXT_PUBLIC_DEMO_MODE=true           # Use seed data only
```
