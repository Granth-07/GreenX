# seed_demo.py — Seeds demo portfolio and watchlist for development
# Idempotent — safe to run multiple times.

"""
Seeds a demo user account with:
- 5 portfolio holdings matching mock_data/portfolio.json
- 2 watchlists matching mock_data/watchlists.json
- 2 saved screens matching mock_data/saved_screens.json

Usage:
    python seeds/seed_demo.py
"""

DEMO_USER = {
    "name": "Demo User",
    "email": "demo@tickerclone.in",
    "password": "Demo@1234",
}

if __name__ == "__main__":
    print(f"[seed_demo] TODO: Implement. Would create user: {DEMO_USER['email']}")
