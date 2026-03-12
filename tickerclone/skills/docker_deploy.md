---
description: Docker and CI/CD best practices for Agent 3 — TickerClone DevOps
---

# Docker + CI/CD Skill — TickerClone Agent 3

## Start Here
Read `docs/ENV_SPEC.md` completely before configuring any service, secret, or environment.

## Docker Best Practices
1. **Multi-stage builds** — Builder stage installs deps, final stage copies artifacts only
2. **Non-root user** — Run containers as non-root:
   ```dockerfile
   RUN adduser --disabled-password --gecos "" appuser
   USER appuser
   ```
3. **Health checks** — Every service needs a health check:
   ```yaml
   healthcheck:
     test: ["CMD", "curl", "-f", "http://localhost:8000/api/health"]
     interval: 30s
     timeout: 10s
     retries: 3
   ```
4. **Pin image versions** — Never use `:latest`. Use `postgres:15-alpine`, `redis:7-alpine`, `python:3.11-slim`, `node:20-alpine`
5. **Secrets** — Never bake secrets into images. Use Docker secrets or environment injection.

## docker-compose.yml Rules
- All services use `depends_on` with `condition: service_healthy`
- Named volumes for persistent data
- Always expose minimal ports (only what's needed externally)

## CI/CD Rules
1. Lint before test — fail fast
2. Test in matrix if multiple Python versions needed
3. Never deploy if tests fail
4. CD triggers: staging on push to `main`, production on manual `workflow_dispatch`
5. Use GitHub environments for protection rules on production

## Secrets in GitHub Actions
```yaml
# Use repository secrets
${{ secrets.DATABASE_URL }}
${{ secrets.JWT_SECRET }}
# Use environment-specific secrets for staging vs prod
```

## Database Migration on Deploy
Run Alembic migrations before starting the backend:
```bash
alembic upgrade head
uvicorn main:app --host 0.0.0.0 --port 8000
```

## nginx Configuration Checklist
- [ ] SPA fallback: `try_files $uri $uri/ /index.html`
- [ ] API proxy to backend with proper headers
- [ ] Static asset caching: `expires 1y`, `Cache-Control: public, immutable`
- [ ] Gzip enabled for text content
- [ ] Rate limiting configured on API endpoints
