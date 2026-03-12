# backend/app/tasks/refresh_shareholding.py
from app.tasks.celery_app import celery_app

@celery_app.task(name="app.tasks.refresh_shareholding.refresh_shareholding")
def refresh_shareholding():
    """[PLANNED] Fetches quarterly shareholding patterns from NSE/BSE. Runs quarterly."""
    pass
