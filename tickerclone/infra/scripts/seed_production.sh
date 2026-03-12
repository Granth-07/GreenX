#!/usr/bin/env bash
# seed_production.sh — Idempotent seed runner for production/staging databases.
# Running this script twice has ZERO side effects (all seed scripts are idempotent).
# Usage: DATABASE_URL=<url> ./seed_production.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SEEDS_DIR="${SCRIPT_DIR}/../../seeds"

if [ -z "${DATABASE_URL:-}" ]; then
  echo "ERROR: DATABASE_URL must be set before running seed_production.sh"
  exit 1
fi

echo "==> [seed_production.sh] Starting idempotent seed run..."

run_seed() {
  local script="$1"
  echo "---"
  echo "==> Seeding: $script"
  python "$script" && echo "   DONE: $script" || {
    echo "   ERROR in $script — aborting seed run"
    exit 1
  }
}

run_seed "${SEEDS_DIR}/seed_stocks.py"
run_seed "${SEEDS_DIR}/seed_mf.py"
run_seed "${SEEDS_DIR}/seed_indices.py"
run_seed "${SEEDS_DIR}/seed_demo.py"

echo "---"
echo "==> [seed_production.sh] All seeds completed ✓"
