# ENV_SPEC.md — TickerClone

All environment variables must be declared here AND in `.env.example` before use.
Never use a variable in code without both declarations existing.

---

## Database (Agent 2)

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `DATABASE_URL` | string | — | PostgreSQL async connection string |

## Redis / Celery (Agent 2)

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `REDIS_URL` | string | — | Redis connection URL (cache + sessions) |
| `CELERY_BROKER_URL` | string | — | Redis URL for Celery task broker |

## Auth (Agent 2)

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `JWT_SECRET` | string | — | HS256 secret, min 32 chars |
| `JWT_ACCESS_EXPIRE_MIN` | int | 60 | Access token TTL in minutes |
| `JWT_REFRESH_EXPIRE_DAYS` | int | 7 | Refresh token TTL in days |

## Market Data (Agent 2)

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `MARKET_DATA_API_KEY` | string | — | API key for market data vendor |
| `MARKET_DATA_BASE_URL` | string | — | Base URL of market data vendor API |

## Monitoring (Agent 2 / Agent 3)

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `SENTRY_DSN_BACKEND` | string | — | Sentry DSN for FastAPI backend |

## Frontend (Agent 1 — must prefix with VITE_)

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `VITE_API_BASE_URL` | string | `http://localhost:8000` | Backend API base URL |
| `VITE_DEMO_MODE` | bool | `true` | Enables mock data mode when `true` |
| `VITE_SENTRY_DSN` | string | — | Sentry DSN for React frontend |

## DevOps (Agent 3)

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `DOCKER_REGISTRY` | string | — | Container registry URL |
| `DEPLOY_ENV` | string | `staging` | Target deployment environment |
