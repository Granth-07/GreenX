# backend/app/tasks/refresh_indices.py
from app.tasks.celery_app import celery_app

@celery_app.task(name="app.tasks.refresh_indices.refresh_indices")
def refresh_indices():
    """[PLANNED] Fetches Nifty/Sensex/Bank Nifty data from NSE API and caches in Redis."""
    pass
