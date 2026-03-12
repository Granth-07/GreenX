# DATA_SOURCES.md — TickerClone

This document lists all external market data sources used by Agent 2 (backend).

---

## Primary Market Data

### NSE India (Official)
- **URL:** https://www.nseindia.com
- **Data:** Real-time quotes, historical OHLCV, corporate actions, indices
- **Notes:** Rate limited. All calls must go through Celery tasks only.

### BSE India (Official)
- **URL:** https://www.bseindia.com
- **Data:** BSE-listed stocks, market data

---

## Mutual Fund Data

### AMFI (Association of Mutual Funds in India)
- **URL:** https://www.amfiindia.com/net-asset-value/nav-history
- **Data:** Daily NAV for all SEBI-registered mutual funds (free)
- **Format:** Pipe-delimited text file, updated daily by 9 PM IST
- **Notes:** Preferred source for NAV data due to official status

---

## Financial Fundamentals

### Screener.in / Trendlyne / Tickertape (Reference)
- Use as reference for data validation only
- Do not scrape — use official exchange APIs or licensed vendors

---

## Vendor Integration Notes

1. All external API calls live in `backend/app/tasks/` (Celery tasks only)
2. Request handlers (`backend/app/api/`) serve from Redis/PostgreSQL only
3. Cache TTL guidelines:
   - Real-time prices: 60 seconds
   - Indices: 60 seconds
   - Financials/ratios: 24 hours
   - NAV: 24 hours
   - MMI: 1 hour
   - FII/DII: 24 hours
4. Always respect rate limits — implement exponential backoff

---

## Demo Mode (VITE_DEMO_MODE=true)

When `VITE_DEMO_MODE=true`, the frontend uses `frontend/src/mock_data/` entirely.
No external API calls are made. This is the default for local development.
