# seed_stocks.py — Seeds NSE/BSE stock master data
# This script is idempotent — running it twice has zero side effects.
# Uses INSERT ... ON CONFLICT DO UPDATE for all records.

"""
[PLANNED] — Agent 2 implements this script.

Usage:
    python seeds/seed_stocks.py

What it does:
1. Loads stock symbol list from a CSV/JSON source (local file or API)
2. Upserts into the `stocks` table via SQLAlchemy
3. Prints summary: inserted, updated, skipped counts.
"""

if __name__ == "__main__":
    print("[seed_stocks] TODO: Implement stock seed. See docs/DATA_SOURCES.md for data.")
