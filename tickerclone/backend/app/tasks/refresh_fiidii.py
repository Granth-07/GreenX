# backend/app/tasks/refresh_fiidii.py
from app.tasks.celery_app import celery_app

@celery_app.task(name="app.tasks.refresh_fiidii.refresh_fiidii")
def refresh_fiidii():
    """[PLANNED] Fetches daily FII/DII data from SEBI/exchange APIs."""
    pass
