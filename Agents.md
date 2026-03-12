# AGENTS.md — TickerClone
> Drop this file into your Antigravity project folder and say:
> **@agents.md instantiate**
> Antigravity will set up the full project structure automatically.

---

## WHAT THIS SYSTEM DOES

TickerClone is a **Tickertape-inspired Indian stock market platform** — a full-stack web app with:
- Live stock screener (4,600+ NSE/BSE stocks, 200+ filters)
- Mutual fund screener (5,000+ funds)
- Portfolio tracker with health score + red flag detection
- Market Mood Index (MMI) dashboard
- Watchlist manager
- Individual stock and MF deep-dive pages

**Three agents run this project in parallel. Each owns a locked domain. They never overlap.**

---

## LAYER 1 — DIRECTIVE (What To Build)

### Project Goal
Build a production-ready Indian stock analysis and portfolio tracking web app.
Every feature must work with mock data before any live API is wired.

### Three Agents — Hard Boundaries

| Agent | Role | Owns | Branch |
|-------|------|------|--------|
| **Agent 1** | Frontend | `frontend/` only | `dev/frontend` |
| **Agent 2** | Backend | `backend/` only | `dev/backend` |
| **Agent 3** | DevOps | `infra/` + `.github/` only | `dev/devops` |

> **Rule:** If the file path does not start with your assigned directory — do not touch it.
> Post a request in `docs/HANDOFFS.md` instead.

### Inputs (What Each Agent Reads)
- **Agent 1** reads: `docs/API_SPEC.md` (endpoint contracts), `docs/DESIGN_SYSTEM.md` (tokens), `frontend/src/mock_data/` (offline data)
- **Agent 2** reads: `docs/ENV_SPEC.md` (env vars), market data vendor docs in `docs/DATA_SOURCES.md`
- **Agent 3** reads: `docs/ENV_SPEC.md` (all env vars before touching infra), `backend/.env.example`
- **All agents** read: `docs/HANDOFFS.md` at the start of every session

### Tools & Scripts
- Frontend: React 18 + Vite + Tailwind CSS + Zustand + React Query + Axios
- Charts: TradingView Lightweight Charts (price) + Recharts (fundamentals)
- Backend: FastAPI (Python 3.11) + SQLAlchemy 2.0 async + PostgreSQL 15 + Redis 7 + Celery
- DevOps: Docker + Docker Compose + GitHub Actions + nginx

---

## LAYER 2 — ORCHESTRATION (How Antigravity Decides)

### Decision Rules for All Agents

1. **Mock data first.** Build every feature against `mock_data/` before wiring any live API.
   Never wait for another agent. Start building immediately with mock data.

2. **API contract is the only bridge.** Agent 1 never reads `backend/` source code.
   Agent 2 writes endpoint shapes to `docs/API_SPEC.md`. Agent 1 reads that doc only.

3. **Endpoint status tags govern integration timing.**
   Agent 1 switches from mock → live only when Agent 2 marks `[READY]` in `API_SPEC.md`.
   ```
   [PLANNED]        → scoped, not started
   [IN PROGRESS]    → being built
   [READY — MOCK]   → returns hardcoded data, safe to wire
   [READY]          → fully tested, production-ready
   ```

4. **Env vars declared before used.** Agent 2 adds any new variable to `.env.example`
   AND `docs/ENV_SPEC.md` before writing code that uses it. Agent 3 reads that doc
   before configuring any infra.

5. **Market data is cache-first.** External API calls happen ONLY in Celery tasks
   (`backend/app/tasks/`). Request handlers serve from Redis or PostgreSQL only.
   This ensures the app never fails due to rate limits during user sessions.

6. **Cross-agent needs → HANDOFFS.md only.** Never edit another agent's files.
   Append a handoff entry and move to your next priority task.

### Self-Healing Instructions
When an error occurs, the agent must:
1. Read the error message fully before attempting a fix
2. Check if the error is caused by a missing env variable → look in `docs/ENV_SPEC.md`
3. Check if the error is caused by an API shape mismatch → look in `docs/API_SPEC.md`
4. Check if the error is caused by a missing dependency → check `package.json` or `requirements.txt`
5. Fix the root cause, not the symptom
6. If blocked for > 30 minutes → post to `docs/HANDOFFS.md` and move to next priority task
7. Never delete another agent's files to resolve a conflict

### Priority Order (Build in This Sequence)

**Agent 1 — Frontend Build Order:**
1. Dashboard page (MMI gauge + indices + movers)
2. Stock Screener page (filter panel + results table)
3. Stock Detail page (chart + financials + peers)
4. Portfolio page (holdings + score + red flags)
5. Watchlist page
6. MF Screener + MF Detail pages
7. Auth pages (Login + Register)
8. Compare page

**Agent 2 — Backend Build Order (unblocks Agent 1 fastest):**
1. `GET /api/health` — lets Agent 3 configure health checks
2. `GET /api/market/indices` + `GET /api/market/mmi` — unblocks Dashboard
3. `GET /api/market/movers` + `/sectors` — completes Dashboard
4. `GET /api/screener/filters` + `POST /api/screener/run` — unblocks Screener
5. `GET /api/stocks/{symbol}` + `/financials` + `/ratios` — unblocks Stock Detail
6. `GET /api/stocks/{symbol}/peers` + `/news` + `/shareholding`
7. `POST /api/auth/register` + `POST /api/auth/login`
8. `GET /api/portfolio` + `POST /api/portfolio/holdings` + `GET /api/portfolio/score` + `/redflags`
9. `GET /api/mf` + `GET /api/mf/{id}` + `/holdings` + `/returns`
10. `POST /api/mf/screener/run`
11. `GET /api/search`
12. `CRUD /api/watchlist`

**Agent 3 — DevOps Build Order:**
1. `docker-compose.yml` — full local stack (unblocks everyone on day 1)
2. `Dockerfile.frontend` + `Dockerfile.backend`
3. `nginx/nginx.conf` — local reverse proxy
4. `.github/workflows/ci.yml` — lint + test pipeline
5. `.github/workflows/cd-staging.yml` — staging deploy
6. `.github/workflows/cd-prod.yml` — production deploy

---

## LAYER 3 — EXECUTION (Directory Structure to Create)

When instantiated, Antigravity must create the following full directory structure:

```
tickerclone/
│
├── frontend/                                   ← AGENT 1 ONLY
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .eslintrc.cjs
│   ├── .env.local.example
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── StockScreener.jsx
│       │   ├── StockDetail.jsx
│       │   ├── MFScreener.jsx
│       │   ├── MFDetail.jsx
│       │   ├── Portfolio.jsx
│       │   ├── Watchlist.jsx
│       │   ├── Compare.jsx
│       │   ├── NotFound.jsx
│       │   └── auth/
│       │       ├── Login.jsx
│       │       ├── Register.jsx
│       │       └── Onboarding.jsx
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Navbar.jsx
│       │   │   ├── Sidebar.jsx
│       │   │   ├── MobileSidebar.jsx
│       │   │   ├── Footer.jsx
│       │   │   └── PageWrapper.jsx
│       │   ├── dashboard/
│       │   │   ├── MMIGauge.jsx
│       │   │   ├── MMIHistory.jsx
│       │   │   ├── IndexCard.jsx
│       │   │   ├── IndexGrid.jsx
│       │   │   ├── TopMoversTable.jsx
│       │   │   ├── SectorHeatmap.jsx
│       │   │   ├── FIIDIIBar.jsx
│       │   │   ├── FiftyTwoWeekFeed.jsx
│       │   │   ├── NewsCard.jsx
│       │   │   ├── NewsFeed.jsx
│       │   │   └── CuratedScreensList.jsx
│       │   ├── screener/
│       │   │   ├── FilterPanel.jsx
│       │   │   ├── FilterGroup.jsx
│       │   │   ├── FilterRow.jsx
│       │   │   ├── FilterChip.jsx
│       │   │   ├── FilterDrawer.jsx
│       │   │   ├── ScreenerTable.jsx
│       │   │   ├── ScreenerTableRow.jsx
│       │   │   ├── ColumnSelector.jsx
│       │   │   ├── SavedScreensList.jsx
│       │   │   ├── SavedScreenCard.jsx
│       │   │   ├── SaveScreenModal.jsx
│       │   │   └── ExportButton.jsx
│       │   ├── charts/
│       │   │   ├── PriceChart.jsx
│       │   │   ├── PriceChartToolbar.jsx
│       │   │   ├── VolumeChart.jsx
│       │   │   ├── FundamentalsBarChart.jsx
│       │   │   ├── EPSLineChart.jsx
│       │   │   ├── AllocationPieChart.jsx
│       │   │   ├── PerformanceLine.jsx
│       │   │   ├── NAVChart.jsx
│       │   │   ├── RollingReturnsChart.jsx
│       │   │   └── ShareholdingPie.jsx
│       │   ├── stock/
│       │   │   ├── StockHeader.jsx
│       │   │   ├── StockBadges.jsx
│       │   │   ├── KeyRatiosCard.jsx
│       │   │   ├── FinancialTabs.jsx
│       │   │   ├── FinancialsTable.jsx
│       │   │   ├── FinancialsToggle.jsx
│       │   │   ├── PeerComparisonTable.jsx
│       │   │   ├── InvestmentChecklist.jsx
│       │   │   ├── ChecklistItem.jsx
│       │   │   ├── ShareholdingSection.jsx
│       │   │   ├── NewsSection.jsx
│       │   │   └── StockAbout.jsx
│       │   ├── mf/
│       │   │   ├── MFHeader.jsx
│       │   │   ├── MFCard.jsx
│       │   │   ├── MFReturnsTable.jsx
│       │   │   ├── MFKeyStats.jsx
│       │   │   ├── TopHoldingsTable.jsx
│       │   │   ├── SectorAllocationBar.jsx
│       │   │   ├── FundManagerCard.jsx
│       │   │   ├── MFPeerTable.jsx
│       │   │   ├── SIPCalculator.jsx
│       │   │   └── LumpsumCalculator.jsx
│       │   ├── portfolio/
│       │   │   ├── PortfolioSummary.jsx
│       │   │   ├── HoldingsTable.jsx
│       │   │   ├── HoldingRow.jsx
│       │   │   ├── AddHoldingModal.jsx
│       │   │   ├── EditHoldingModal.jsx
│       │   │   ├── DeleteHoldingConfirm.jsx
│       │   │   ├── PortfolioScoreCard.jsx
│       │   │   ├── ScoreDimension.jsx
│       │   │   ├── RedFlagList.jsx
│       │   │   ├── RedFlagItem.jsx
│       │   │   ├── AllocationSection.jsx
│       │   │   └── BenchmarkComparison.jsx
│       │   ├── watchlist/
│       │   │   ├── WatchlistSwitcher.jsx
│       │   │   ├── WatchlistItemList.jsx
│       │   │   ├── WatchlistItem.jsx
│       │   │   ├── AddToWatchlistModal.jsx
│       │   │   ├── CreateWatchlistModal.jsx
│       │   │   └── DeleteWatchlistConfirm.jsx
│       │   └── shared/
│       │       ├── SearchBar.jsx
│       │       ├── SearchDropdown.jsx
│       │       ├── PriceTag.jsx
│       │       ├── GainLossText.jsx
│       │       ├── Skeleton.jsx
│       │       ├── TableSkeleton.jsx
│       │       ├── CardSkeleton.jsx
│       │       ├── ErrorBoundary.jsx
│       │       ├── ErrorState.jsx
│       │       ├── EmptyState.jsx
│       │       ├── Modal.jsx
│       │       ├── ConfirmDialog.jsx
│       │       ├── Tooltip.jsx
│       │       ├── Badge.jsx
│       │       ├── Button.jsx
│       │       ├── IconButton.jsx
│       │       ├── Input.jsx
│       │       ├── NumberInput.jsx
│       │       ├── Select.jsx
│       │       ├── RangeSlider.jsx
│       │       ├── Tabs.jsx
│       │       ├── Pagination.jsx
│       │       ├── SortIcon.jsx
│       │       └── ProtectedRoute.jsx
│       ├── hooks/
│       │   ├── useScreener.js
│       │   ├── useMFScreener.js
│       │   ├── useStockDetail.js
│       │   ├── useMFDetail.js
│       │   ├── usePortfolio.js
│       │   ├── useWatchlist.js
│       │   ├── useMarket.js
│       │   ├── useSearch.js
│       │   ├── useAuth.js
│       │   ├── useTheme.js
│       │   └── useLocalStorage.js
│       ├── store/
│       │   ├── index.js
│       │   ├── screenerStore.js
│       │   ├── mfScreenerStore.js
│       │   ├── portfolioStore.js
│       │   ├── watchlistStore.js
│       │   ├── authStore.js
│       │   └── uiStore.js
│       ├── services/
│       │   ├── api.js
│       │   ├── stockService.js
│       │   ├── screenerService.js
│       │   ├── mfService.js
│       │   ├── portfolioService.js
│       │   ├── watchlistService.js
│       │   ├── marketService.js
│       │   ├── searchService.js
│       │   └── authService.js
│       ├── config/
│       │   └── config.js
│       ├── styles/
│       │   ├── theme.js
│       │   ├── globals.css
│       │   └── charts.css
│       ├── utils/
│       │   ├── formatters.js
│       │   ├── dateHelpers.js
│       │   ├── colorHelpers.js
│       │   ├── validators.js
│       │   └── screenerHelpers.js
│       └── mock_data/
│           ├── stocks_list.json
│           ├── stock_detail_RELIANCE.json
│           ├── stock_detail_TCS.json
│           ├── stock_financials_RELIANCE.json
│           ├── stock_ratios_RELIANCE.json
│           ├── stock_peers_RELIANCE.json
│           ├── stock_shareholding_RELIANCE.json
│           ├── stock_news.json
│           ├── screener_filters.json
│           ├── screener_results.json
│           ├── saved_screens.json
│           ├── mf_list.json
│           ├── mf_detail_PPFAS.json
│           ├── mf_holdings_PPFAS.json
│           ├── mf_returns_PPFAS.json
│           ├── mf_screener_results.json
│           ├── portfolio.json
│           ├── portfolio_score.json
│           ├── portfolio_redflags.json
│           ├── portfolio_allocation.json
│           ├── watchlists.json
│           ├── market_indices.json
│           ├── market_movers.json
│           ├── market_52w.json
│           ├── market_fiidii.json
│           └── mmi.json
│
├── backend/                                    ← AGENT 2 ONLY
│   ├── main.py
│   ├── requirements.txt
│   ├── alembic.ini
│   ├── pytest.ini
│   ├── .env.example
│   └── app/
│       ├── api/
│       │   ├── __init__.py
│       │   ├── health.py
│       │   ├── auth.py
│       │   ├── stocks.py
│       │   ├── screener.py
│       │   ├── mutual_funds.py
│       │   ├── portfolio.py
│       │   ├── watchlist.py
│       │   ├── market.py
│       │   └── search.py
│       ├── models/
│       │   ├── __init__.py
│       │   ├── user.py
│       │   ├── stock.py
│       │   ├── stock_price.py
│       │   ├── stock_financials.py
│       │   ├── stock_ratios.py
│       │   ├── stock_shareholding.py
│       │   ├── mutual_fund.py
│       │   ├── mf_nav_history.py
│       │   ├── mf_holding.py
│       │   ├── portfolio.py
│       │   ├── holding.py
│       │   ├── watchlist.py
│       │   ├── watchlist_item.py
│       │   └── saved_screen.py
│       ├── schemas/
│       │   ├── __init__.py
│       │   ├── common.py
│       │   ├── auth.py
│       │   ├── stock.py
│       │   ├── screener.py
│       │   ├── mutual_fund.py
│       │   ├── portfolio.py
│       │   ├── watchlist.py
│       │   └── market.py
│       ├── services/
│       │   ├── __init__.py
│       │   ├── auth_service.py
│       │   ├── screener_engine.py
│       │   ├── mf_screener_engine.py
│       │   ├── portfolio_scorer.py
│       │   ├── redflag_detector.py
│       │   ├── mmi_calculator.py
│       │   ├── sip_calculator.py
│       │   ├── cache_service.py
│       │   └── search_service.py
│       ├── middleware/
│       │   ├── __init__.py
│       │   ├── auth_middleware.py
│       │   ├── rate_limiter.py
│       │   └── request_logger.py
│       ├── db/
│       │   ├── __init__.py
│       │   ├── database.py
│       │   ├── base.py
│       │   └── migrations/
│       │       ├── env.py
│       │       ├── script.py.mako
│       │       └── versions/
│       │           ├── 001_users_auth.py
│       │           ├── 002_stocks_core.py
│       │           ├── 003_mutual_funds.py
│       │           ├── 004_portfolio.py
│       │           └── 005_watchlist_screens.py
│       ├── tasks/
│       │   ├── __init__.py
│       │   ├── celery_app.py
│       │   ├── refresh_stock_prices.py
│       │   ├── refresh_stock_ratios.py
│       │   ├── refresh_indices.py
│       │   ├── refresh_mf_nav.py
│       │   ├── refresh_mmi.py
│       │   ├── refresh_fiidii.py
│       │   └── refresh_shareholding.py
│       └── utils/
│           ├── __init__.py
│           ├── pagination.py
│           ├── formatters.py
│           └── date_utils.py
├── seeds/
│   ├── seed_stocks.py
│   ├── seed_mf.py
│   ├── seed_indices.py
│   └── seed_demo.py
└── tests/
    ├── conftest.py
    ├── test_screener_engine.py
    ├── test_portfolio_scorer.py
    ├── test_redflag_detector.py
    ├── test_mmi_calculator.py
    ├── test_auth.py
    ├── test_api_stocks.py
    ├── test_api_screener.py
    └── test_api_portfolio.py
│
├── infra/                                      ← AGENT 3 ONLY
│   ├── docker/
│   │   ├── Dockerfile.frontend
│   │   ├── Dockerfile.backend
│   │   ├── docker-compose.yml
│   │   └── docker-compose.test.yml
│   ├── nginx/
│   │   ├── nginx.conf
│   │   └── nginx.prod.conf
│   └── scripts/
│       ├── deploy.sh
│       ├── rollback.sh
│       ├── healthcheck.sh
│       └── seed_production.sh
│
├── .github/                                    ← AGENT 3 ONLY
│   └── workflows/
│       ├── ci.yml
│       ├── cd-staging.yml
│       └── cd-prod.yml
│
├── shared/                                     ← READ-ONLY (human edits only)
│   └── types/
│       ├── stock.types.ts
│       ├── mf.types.ts
│       ├── screener.types.ts
│       ├── portfolio.types.ts
│       └── market.types.ts
│
├── docs/
│   ├── API_SPEC.md
│   ├── ENV_SPEC.md
│   ├── DESIGN_SYSTEM.md
│   ├── HANDOFFS.md
│   ├── DATA_SOURCES.md
│   └── CHANGELOG.md
│
├── temp/                                       ← Temporary execution files (gitignored)
│   ├── directives/
│   ├── execution_scripts/
│   └── logs/
│
├── .env.example
├── .env                                        ← NEVER COMMIT (gitignored)
├── .gitignore
└── AGENTS.md                                   ← This file
```

---

## ENVIRONMENT FILE

All secrets and keys live in `.env` at the project root.
`.env` is gitignored. Only `.env.example` is committed.
Agent 2 declares all app variables. Agent 3 declares all infra variables.
No agent uses a variable before it is listed in both `.env.example` AND `docs/ENV_SPEC.md`.

```bash
# ── DATABASE ──────────────────────────────────
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/tickerclone

# ── REDIS ─────────────────────────────────────
REDIS_URL=redis://localhost:6379/0
CELERY_BROKER_URL=redis://localhost:6379/1

# ── AUTH ──────────────────────────────────────
JWT_SECRET=your_secret_key_minimum_32_characters_here
JWT_ACCESS_EXPIRE_MIN=60
JWT_REFRESH_EXPIRE_DAYS=7

# ── MARKET DATA ───────────────────────────────
MARKET_DATA_API_KEY=your_market_data_api_key
MARKET_DATA_BASE_URL=https://api.yourmarketdataprovider.com

# ── MONITORING ────────────────────────────────
SENTRY_DSN_BACKEND=your_sentry_backend_dsn

# ── FRONTEND (prefix VITE_) ───────────────────
VITE_API_BASE_URL=http://localhost:8000
VITE_DEMO_MODE=true
VITE_SENTRY_DSN=your_sentry_frontend_dsn

# ── DEVOPS ────────────────────────────────────
DOCKER_REGISTRY=your_registry_url
DEPLOY_ENV=staging
```

---

## SKILLS

Place skill files in a `skills/` folder inside the project.
Each agent can be given a skill file with `@skills/skillname.md`.

```
skills/
├── frontend_design.md       ← Give to Agent 1: enforces design system rules
├── api_contract.md          ← Give to Agent 2: enforces API response format
└── docker_deploy.md         ← Give to Agent 3: enforces Docker + CI/CD best practices
```

---

## HANDOFF PROTOCOL

Append to `docs/HANDOFFS.md` when any agent needs something from another domain:

```markdown
## [HANDOFF-###] — YYYY-MM-DD
**From:** Agent [1 / 2 / 3]
**To:** Agent [1 / 2 / 3]
**Blocking:** YES / NO
**Request:** [Exact description of what is needed]
**Context:** [Why it is needed, which feature it unblocks]
**Expected by:** [date or milestone]
**Status:** [ ] Open  [ ] In Progress  [ ] Done
```

---

## AGENT MANAGER SETUP (Antigravity)

Open Agent Manager in Antigravity (top right → Agent Manager).
Create 3 agents exactly as follows:

**Agent 1:**
> Role: You are a senior React frontend developer.
> Task: Build the frontend for TickerClone — an Indian stock market web app.
> Scope: Work exclusively in the `frontend/` directory.
> Read `docs/API_SPEC.md` for API contracts. Use `frontend/src/mock_data/` until endpoints are marked `[READY]`.
> Check `docs/HANDOFFS.md` before starting each session.

**Agent 2:**
> Role: You are a senior Python backend engineer.
> Task: Build the backend API for TickerClone using FastAPI + PostgreSQL + Redis.
> Scope: Work exclusively in the `backend/` directory.
> Write all endpoint contracts to `docs/API_SPEC.md` with status tags before building.
> Add all new env variables to `.env.example` and `docs/ENV_SPEC.md` before using them.
> Check `docs/HANDOFFS.md` before starting each session.

**Agent 3:**
> Role: You are a senior DevOps engineer.
> Task: Set up Docker, CI/CD pipelines, and deployment for TickerClone.
> Scope: Work exclusively in `infra/` and `.github/` directories.
> Read `docs/ENV_SPEC.md` before configuring any environment or secrets.
> Start with `docker-compose.yml` to unblock Agents 1 and 2 immediately.
> Check `docs/HANDOFFS.md` before starting each session.

---

## API RESPONSE FORMAT (Agent 2 enforces on every endpoint)

```json
{
  "success": true,
  "data": {},
  "meta": { "page": 1, "per_page": 50, "total": 4623 },
  "error": null,
  "timestamp": "2026-03-13T00:00:00Z"
}
```

---

## DESIGN TOKENS (Agent 1 enforces — never hardcode colours in JSX)

```javascript
// frontend/src/styles/theme.js
bgPrimary:    "#0A0E17"   // main background
bgSurface:    "#111827"   // cards, panels
bgElevated:   "#1F2937"   // modals, dropdowns
textPrimary:  "#F9FAFB"
textSecondary:"#9CA3AF"
textMuted:    "#6B7280"
accentBlue:   "#3B82F6"   // primary buttons, active states
accentTeal:   "#14B8A6"   // tags, secondary highlights
gainGreen:    "#10B981"   // profit, price up
lossRed:      "#EF4444"   // loss, price down
warnAmber:    "#F59E0B"   // warnings, caution
border:       "#374151"
fontSans:     "Inter"
fontMono:     "JetBrains Mono"  // prices, chart axes
```

---

## DEMO DATA REFERENCE (Agent 1 mock_data)

| Symbol | Mock PE | Mock ROCE | Mock Price |
|--------|---------|-----------|------------|
| RELIANCE | 24.5 | 11.2% | ₹2,680 |
| TCS | 32.1 | 55.4% | ₹3,050 |
| HDFCBANK | 18.7 | 16.8% | ₹1,720 |
| INFY | 28.3 | 38.1% | ₹1,510 |
| BAJFINANCE | 31.2 | 13.6% | ₹7,200 |

**MMI Mock:** Score **38** | Zone: **Fear**
**Portfolio Mock Score:** 68/100 | Red flags: IT overweight (42%), TCS below 200-day SMA

---

## NON-NEGOTIABLES — ALL AGENTS

1. Never commit `.env`. Only `.env.example` is committed.
2. Never edit outside your assigned directory. Use HANDOFFS.md.
3. Mock data first — every feature before any live API.
4. Market data fetching in Celery tasks only — never in request handlers.
5. Portfolio scorer + red flag detector are rule-based — no external API calls.
6. All API endpoints return the standard response format above.
7. `shared/` is read-only — post handoff to human for type changes.
8. `AGENTS.md` is read-only — human edits only.
9. `main` branch is always deployable — never merge broken code.
10. All seed scripts are idempotent — running twice has zero side effects.

---

*TickerClone AGENTS.md — Last updated March 2026*
*Drop this file in your Antigravity folder and say: @agents.md instantiate*
