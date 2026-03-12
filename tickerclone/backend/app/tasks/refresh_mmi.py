# backend/app/tasks/refresh_mmi.py
from app.tasks.celery_app import celery_app

@celery_app.task(name="app.tasks.refresh_mmi.refresh_mmi")
def refresh_mmi():
    """[PLANNED] Calculates Market Mood Index from VIX + FII flows + put-call ratio. Caches in Redis (TTL 1h)."""
    pass
