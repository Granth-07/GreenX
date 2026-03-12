# backend/app/tasks/refresh_stock_ratios.py
from app.tasks.celery_app import celery_app

@celery_app.task(name="app.tasks.refresh_stock_ratios.refresh_ratios")
def refresh_ratios():
    """[PLANNED] Refreshes PE/PB/ROCE/ROE ratios for all stocks. Runs nightly."""
    pass
