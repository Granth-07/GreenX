#!/usr/bin/env bash
# healthcheck.sh — Verify the TickerClone stack is alive.
# Returns 0 if healthy, 1 if any check fails.
# Usage: HEALTH_HOST=<hostname> ./healthcheck.sh
set -euo pipefail

HOST="${HEALTH_HOST:-localhost}"
PORT="${HEALTH_PORT:-80}"
MAX_RETRIES=5
SLEEP_SEC=5

check_endpoint() {
  local label="$1"
  local url="$2"
  local retries=0

  echo -n "==> Checking $label ($url)..."
  while [ "$retries" -lt "$MAX_RETRIES" ]; do
    HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 "$url" || true)
    if [ "$HTTP_STATUS" -eq 200 ]; then
      echo " OK ($HTTP_STATUS)"
      return 0
    fi
    retries=$((retries + 1))
    echo -n " retry $retries/$MAX_RETRIES..."
    sleep "$SLEEP_SEC"
  done

  echo " FAILED (last status: $HTTP_STATUS)"
  return 1
}

FAILED=0

check_endpoint "API health"   "http://${HOST}:${PORT}/api/health"   || FAILED=1
check_endpoint "Frontend SPA" "http://${HOST}:${PORT}/"             || FAILED=1

if [ "$FAILED" -eq 0 ]; then
  echo "==> All health checks passed ✓"
  exit 0
else
  echo "==> One or more health checks FAILED ✗"
  exit 1
fi
