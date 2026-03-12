# backend/app/tasks/celery_app.py
# Celery application — all market data fetching happens here ONLY
import os
from celery import Celery

CELERY_BROKER_URL = os.getenv("CELERY_BROKER_URL", "redis://localhost:6379/1")

celery_app = Celery(
    "tickerclone",
    broker=CELERY_BROKER_URL,
    include=[
        "app.tasks.refresh_stock_prices",
        "app.tasks.refresh_stock_ratios",
        "app.tasks.refresh_indices",
        "app.tasks.refresh_mf_nav",
        "app.tasks.refresh_mmi",
        "app.tasks.refresh_fiidii",
        "app.tasks.refresh_shareholding",
    ],
)

celery_app.conf.beat_schedule = {
    "refresh-prices-every-minute": {
        "task": "app.tasks.refresh_stock_prices.refresh_prices",
        "schedule": 60.0,
    },
    "refresh-indices-every-minute": {
        "task": "app.tasks.refresh_indices.refresh_indices",
        "schedule": 60.0,
    },
    "refresh-mmi-every-hour": {
        "task": "app.tasks.refresh_mmi.refresh_mmi",
        "schedule": 3600.0,
    },
    "refresh-fiidii-daily": {
        "task": "app.tasks.refresh_fiidii.refresh_fiidii",
        "schedule": 86400.0,
    },
    "refresh-nav-daily": {
        "task": "app.tasks.refresh_mf_nav.refresh_nav",
        "schedule": 86400.0,
    },
}
