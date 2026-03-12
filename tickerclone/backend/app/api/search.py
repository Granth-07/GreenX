# backend/app/api/search.py
# [READY — MOCK] — Search endpoint
from fastapi import APIRouter
from app.schemas.common import ok
from app.services.search_service import search_all

router = APIRouter()

@router.get("/search")
async def search(q: str = "", limit: int = 5):
    """[READY — MOCK] Returns matching stocks and MFs."""
    if len(q) < 2:
        return ok({"stocks": [], "mutual_funds": []})
        
    results = search_all(q, limit)
    return ok(results)
