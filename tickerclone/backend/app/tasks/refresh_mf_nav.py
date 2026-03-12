# backend/app/tasks/refresh_mf_nav.py
from app.tasks.celery_app import celery_app

@celery_app.task(name="app.tasks.refresh_mf_nav.refresh_nav")
def refresh_nav():
    """[PLANNED] Fetches daily NAV from AMFI flat file and updates mf_nav_history table."""
    pass
