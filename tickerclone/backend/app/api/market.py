# backend/app/api/market.py
# [READY — MOCK] — Market data endpoints
from fastapi import APIRouter
from app.schemas.common import ok
from app.mock.market import INDICES, MOVERS, SECTORS, FIIDII, FIFTY_TWO_W
from app.services.mmi_calculator import get_mmi_data

router = APIRouter()

@router.get("/indices")
async def get_indices():
    """[READY — MOCK] Returns Nifty 50, Sensex, Bank Nifty, Nifty IT current values."""
    return ok(INDICES)

@router.get("/mmi")
async def get_mmi():
    """[READY — MOCK] Returns current Market Mood Index score and history."""
    return ok(get_mmi_data())

@router.get("/movers")
async def get_movers(type: str = "top_gainers", exchange: str = "NSE", limit: int = 10):
    """[READY — MOCK] Returns top gainers/losers/most active stocks."""
    data = MOVERS.get(type, [])
    return ok(data[:limit])

@router.get("/sectors")
async def get_sectors():
    """[READY — MOCK] Returns sector-wise performance heatmap."""
    return ok(SECTORS)

@router.get("/fiidii")
async def get_fiidii():
    """[READY — MOCK] Returns 30-day FII and DII buy/sell data."""
    return ok(FIIDII)

@router.get("/52w")
async def get_52w(type: str = "high"):
    """[READY — MOCK] Returns stocks hitting 52-week high or low."""
    data = FIFTY_TWO_W.get(type, [])
    return ok(data)
