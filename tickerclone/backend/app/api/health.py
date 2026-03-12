# backend/app/api/health.py
from fastapi import APIRouter
from datetime import datetime, timezone

router = APIRouter()

@router.get("/health", tags=["Health"])
async def health_check():
    """Returns service status. Used by Docker health checks and Agent 3."""
    return {
        "success": True,
        "data": {
            "status": "ok",
            "service": "tickerclone-backend",
            "version": "0.1.0",
            "db": "mock",         # Explicitly marking as mock
            "redis": "unavailable" # Redis will be checked via ping in real implementation
        },
        "meta": {},
        "error": None,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
