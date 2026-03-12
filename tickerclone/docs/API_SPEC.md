# API_SPEC.md — TickerClone

All endpoints follow the standard response envelope:

```json
{
  "success": true,
  "data": {},
  "meta": { "page": 1, "per_page": 50, "total": 0 },
  "error": null,
  "timestamp": "2026-03-13T00:00:00Z"
}
```

Status tags: `[PLANNED]` | `[IN PROGRESS]` | `[READY — MOCK]` | `[READY]`

---

## Health

### `GET /api/health` `[PLANNED]`
Returns service status including DB and Redis connectivity.

---

## Market

### `GET /api/market/indices` `[PLANNED]`
Returns Nifty 50, Sensex, Nifty Bank, Nifty IT, Nifty Midcap current values, change%, and sparkline data.

### `GET /api/market/mmi` `[PLANNED]`
Returns current Market Mood Index score (0–100), zone label (Extreme Fear / Fear / Greed / Extreme Greed), and 30-day history.

### `GET /api/market/movers` `[PLANNED]`
Query params: `type` (top_gainers | top_losers | most_active), `exchange` (NSE | BSE), `limit` (default 10).

### `GET /api/market/sectors` `[PLANNED]`
Returns sector-wise performance heatmap data (sector name, change%, color intensity).

### `GET /api/market/fiidii` `[PLANNED]`
Returns 30-day FII and DII net buy/sell data.

### `GET /api/market/52w` `[PLANNED]`
Returns stocks hitting 52-week high/low (paginated).

---

## Stocks

### `GET /api/stocks` `[PLANNED]`
Query params: `page`, `per_page`, `exchange`. Returns paginated stock list for screener table.

### `GET /api/stocks/{symbol}` `[PLANNED]`
Returns full stock profile: name, symbol, exchange, sector, industry, CMP, market cap, 52w high/low, badges.

### `GET /api/stocks/{symbol}/financials` `[PLANNED]`
Query params: `type` (income | balance | cashflow), `period` (annual | quarterly).

### `GET /api/stocks/{symbol}/ratios` `[PLANNED]`
Returns PE, PB, ROCE, ROE, D/E, dividend yield, EPS, PAT margin, etc.

### `GET /api/stocks/{symbol}/peers` `[PLANNED]`
Returns list of peer stocks with key comparison metrics.

### `GET /api/stocks/{symbol}/news` `[PLANNED]`
Returns latest news articles related to the stock.

### `GET /api/stocks/{symbol}/shareholding` `[PLANNED]`
Returns promoter, FII, DII, public shareholding percentages (quarterly trend).

---

## Screener

### `GET /api/screener/filters` `[PLANNED]`
Returns all available filter definitions (name, type, min, max, unit, options).

### `POST /api/screener/run` `[PLANNED]`
Body: `{ filters: [...], sort_by, sort_dir, page, per_page }`. Returns filtered stock list.

### `GET /api/screener/saved` `[PLANNED]`
Returns user's saved screens (auth required).

### `POST /api/screener/saved` `[PLANNED]`
Saves a screen (auth required).

### `DELETE /api/screener/saved/{id}` `[PLANNED]`
Deletes a saved screen (auth required).

---

## Mutual Funds

### `GET /api/mf` `[PLANNED]`
Query params: `page`, `per_page`, `category`, `amc`. Returns paginated fund list.

### `GET /api/mf/{id}` `[PLANNED]`
Returns full fund profile: name, AMC, category, sub-category, AUM, NAV, expense ratio, fund manager.

### `GET /api/mf/{id}/holdings` `[PLANNED]`
Returns top 10 stock holdings with percentage weight.

### `GET /api/mf/{id}/returns` `[PLANNED]`
Returns 1M, 3M, 6M, 1Y, 3Y, 5Y, 10Y returns vs benchmark vs category average.

### `POST /api/mf/screener/run` `[PLANNED]`
Body: `{ filters: [...], sort_by, sort_dir, page, per_page }`. Filters MF universe.

---

## Portfolio

### `GET /api/portfolio` `[PLANNED]`
Returns user's portfolio summary (auth required).

### `POST /api/portfolio/holdings` `[PLANNED]`
Adds a holding (auth required). Body: `{ symbol, quantity, avg_price, buy_date }`.

### `PUT /api/portfolio/holdings/{id}` `[PLANNED]`
Updates a holding (auth required).

### `DELETE /api/portfolio/holdings/{id}` `[PLANNED]`
Deletes a holding (auth required).

### `GET /api/portfolio/score` `[PLANNED]`
Returns portfolio health score (0–100) with dimension breakdown (auth required).

### `GET /api/portfolio/redflags` `[PLANNED]`
Returns list of rule-based red flag alerts for the portfolio (auth required).

---

## Watchlist

### `GET /api/watchlist` `[PLANNED]`
Returns all user watchlists with items (auth required).

### `POST /api/watchlist` `[PLANNED]`
Creates a new watchlist (auth required).

### `PUT /api/watchlist/{id}` `[PLANNED]`
Renames a watchlist (auth required).

### `DELETE /api/watchlist/{id}` `[PLANNED]`
Deletes a watchlist (auth required).

### `POST /api/watchlist/{id}/items` `[PLANNED]`
Adds a stock to a watchlist (auth required).

### `DELETE /api/watchlist/{id}/items/{symbol}` `[PLANNED]`
Removes a stock from a watchlist (auth required).

---

## Auth

### `POST /api/auth/register` `[PLANNED]`
Body: `{ name, email, password }`. Returns JWT tokens.

### `POST /api/auth/login` `[PLANNED]`
Body: `{ email, password }`. Returns JWT tokens.

### `POST /api/auth/refresh` `[PLANNED]`
Body: `{ refresh_token }`. Returns new access token.

### `POST /api/auth/logout` `[PLANNED]`
Invalidates refresh token (auth required).

---

## Search

### `GET /api/search` `[PLANNED]`
Query params: `q` (min 2 chars). Returns matching stocks and MFs (top 10 each, fast).
