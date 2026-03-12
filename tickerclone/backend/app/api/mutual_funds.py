# backend/app/api/mutual_funds.py
# [READY — MOCK] — Mutual Fund endpoints
from fastapi import APIRouter, HTTPException
from app.schemas.common import ok
from app.mock.mutual_funds import MUTUAL_FUNDS
from app.services.mf_screener_engine import run_mf_screener, get_mf_filter_definitions
from app.schemas.mutual_fund import MFScreenerRequest
from app.utils.pagination import paginate

router = APIRouter()

def get_mf_by_id(mf_id: str):
    mf = next((m for m in MUTUAL_FUNDS if m["id"] == mf_id or m["scheme_code"] == mf_id), None)
    if not mf:
        raise HTTPException(status_code=404, detail=f"Mutual Fund {mf_id} not found")
    return mf

@router.get("")
async def list_mfs(page: int = 1, per_page: int = 50, category: str = None, amc: str = None):
    """[READY — MOCK] Returns paginated fund list."""
    filtered = MUTUAL_FUNDS
    if category:
        filtered = [m for m in filtered if m["category"].lower() == category.lower()]
    if amc:
        filtered = [m for m in filtered if m["amc"].lower() == amc.lower()]
        
    paginated, meta = paginate(filtered, page, per_page)
    return ok(paginated, meta=meta)

@router.get("/{id}")
async def get_mf(id: str):
    """[READY — MOCK] Returns full fund profile."""
    return ok(get_mf_by_id(id))

@router.get("/{id}/holdings")
async def get_mf_holdings(id: str):
    """[READY — MOCK] Returns top stock holdings."""
    mf = get_mf_by_id(id)
    return ok(mf.get("top_holdings", []))

@router.get("/{id}/returns")
async def get_mf_returns(id: str):
    """[READY — MOCK] Returns 1M to 5Y returns."""
    mf = get_mf_by_id(id)
    ret = [
        {"period": "1M", "fund_return": mf.get("returns_1m"), "benchmark_return": mf.get("returns_1m", 0) - 0.5},
        {"period": "3M", "fund_return": mf.get("returns_3m"), "benchmark_return": mf.get("returns_3m", 0) - 0.8},
        {"period": "6M", "fund_return": mf.get("returns_6m"), "benchmark_return": mf.get("returns_6m", 0) - 1.2},
        {"period": "1Y", "fund_return": mf.get("returns_1y"), "benchmark_return": mf.get("returns_1y", 0) - 2.5},
        {"period": "3Y", "fund_return": mf.get("returns_3y"), "benchmark_return": mf.get("returns_3y", 0) - 1.5},
        {"period": "5Y", "fund_return": mf.get("returns_5y"), "benchmark_return": mf.get("returns_5y", 0) - 1.2},
    ]
    return ok(ret)

@router.post("/screener/run")
async def run_mf_screener_api(body: MFScreenerRequest):
    """[READY — MOCK] Filters MF universe."""
    filters = [f if isinstance(f, dict) else f.model_dump() for f in body.filters]
    results, meta = run_mf_screener(filters, body.sort_by, body.sort_dir, body.page, body.per_page)
    return ok(results, meta=meta)
