# backend/app/tasks/refresh_stock_prices.py
# [PLANNED] — Fetches stock prices from market data vendor and stores in Redis + PostgreSQL
from app.tasks.celery_app import celery_app

@celery_app.task(name="app.tasks.refresh_stock_prices.refresh_prices")
def refresh_prices():
    """[PLANNED] Fetches live prices from MARKET_DATA_BASE_URL, stores in Redis (TTL 60s) and PostgreSQL stock_price table."""
    pass
