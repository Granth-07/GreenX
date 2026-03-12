#!/usr/bin/env bash
# deploy.sh — Pull latest images and restart the full TickerClone stack.
# Usage: DEPLOY_SHA=<git_sha> DOCKER_REGISTRY=<registry_url> ./deploy.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COMPOSE_FILE="${SCRIPT_DIR}/../docker/docker-compose.yml"
REGISTRY="${DOCKER_REGISTRY:-}"
SHA="${DEPLOY_SHA:-latest}"

echo "==> [deploy.sh] Starting deployment (sha=$SHA, env=${DEPLOY_ENV:-local})"

# ── Pull latest images ────────────────────────────────────────────────────────
if [ -n "$REGISTRY" ]; then
  echo "==> Pulling images from $REGISTRY..."
  docker pull "$REGISTRY/tickerclone-backend:$SHA"
  docker pull "$REGISTRY/tickerclone-frontend:$SHA"

  # Tag as 'current' for compose to pick up
  docker tag "$REGISTRY/tickerclone-backend:$SHA"   tickerclone-backend:current
  docker tag "$REGISTRY/tickerclone-frontend:$SHA"  tickerclone-frontend:current
fi

# ── Bring up the stack ────────────────────────────────────────────────────────
echo "==> Bringing up services..."
docker compose -f "$COMPOSE_FILE" up -d --remove-orphans

# ── Wait for health ────────────────────────────────────────────────────────────
echo "==> Waiting for services to be healthy..."
MAX_WAIT=120
ELAPSED=0
until docker compose -f "$COMPOSE_FILE" ps | grep -qE "healthy" || [ "$ELAPSED" -ge "$MAX_WAIT" ]; do
  sleep 5
  ELAPSED=$((ELAPSED + 5))
done

# Final health check
"${SCRIPT_DIR}/healthcheck.sh" || {
  echo "ERROR: Health check failed after deploy. Check logs: docker compose logs"
  exit 1
}

echo "==> [deploy.sh] Deployment complete ✓"
