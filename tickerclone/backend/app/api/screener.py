# backend/app/api/screener.py
# [READY — MOCK] — Screener endpoints
from fastapi import APIRouter
from app.schemas.screener import ScreenerRunRequest, SaveScreenRequest
from app.schemas.common import ok
from app.services.screener_engine import run_screener, get_filter_definitions
import uuid
from datetime import datetime, timezone

router = APIRouter()

# In-memory mock for saved screens
SAVED_SCREENS = []

@router.get("/filters")
async def get_filters():
    """[READY — MOCK] Returns all available filter definitions."""
    return ok(get_filter_definitions())

@router.post("/run")
async def run_screener_api(body: ScreenerRunRequest):
    """[READY — MOCK] Runs screener with given filters."""
    # Convert Pydantic objects to dicts for the service
    filters = [f.model_dump() for f in body.filters]
    results, meta = run_screener(filters, body.sort_by, body.sort_dir, body.page, body.per_page)
    return ok(results, meta=meta)

@router.get("/saved")
async def get_saved():
    """[READY — MOCK] Returns user's saved screens. Auth required."""
    return ok(SAVED_SCREENS)

@router.post("/saved")
async def save_screen(body: SaveScreenRequest):
    """[READY — MOCK] Saves a screen. Auth required."""
    screen = {
        "id": str(uuid.uuid4()),
        "name": body.name,
        "filters": [f.model_dump() for f in body.filters],
        "sort_by": body.sort_by,
        "sort_dir": body.sort_dir,
        "screen_type": body.screen_type,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    SAVED_SCREENS.append(screen)
    return ok(screen)

@router.delete("/saved/{id}")
async def delete_screen(id: str):
    """[READY — MOCK] Deletes a saved screen. Auth required."""
    global SAVED_SCREENS
    SAVED_SCREENS = [s for s in SAVED_SCREENS if s["id"] != id]
    return ok({"deleted": id})
