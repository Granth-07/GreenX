#!/usr/bin/env bash
# rollback.sh — Re-deploy the previous image SHA.
# Usage: PREV_SHA=<git_sha> DOCKER_REGISTRY=<registry_url> ./rollback.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

PREV="${PREV_SHA:-}"
if [ -z "$PREV" ]; then
  echo "ERROR: PREV_SHA must be set (e.g. PREV_SHA=abc1234 ./rollback.sh)"
  exit 1
fi

echo "==> [rollback.sh] Rolling back to sha=$PREV"

# Re-run deploy with the previous SHA
export DEPLOY_SHA="$PREV"
"${SCRIPT_DIR}/deploy.sh"

echo "==> [rollback.sh] Rollback to $PREV complete ✓"
