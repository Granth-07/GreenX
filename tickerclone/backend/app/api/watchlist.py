# backend/app/api/watchlist.py
# [READY — MOCK] — Watchlist endpoints
from fastapi import APIRouter, HTTPException
from app.schemas.watchlist import CreateWatchlistIn, AddItemIn
from app.schemas.common import ok
from app.mock.stocks import STOCKS
import uuid
from datetime import datetime, timezone

router = APIRouter()

# In-memory watchlists
MOCK_WATCHLISTS = [
    {
        "id": "wl1",
        "name": "Tech Giants",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "items": [
            {"symbol": "TCS"},
            {"symbol": "INFY"},
            {"symbol": "WIPRO"}
        ]
    },
    {
        "id": "wl2",
        "name": "Banking",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "items": [
            {"symbol": "HDFCBANK"},
            {"symbol": "SBIN"}
        ]
    }
]

def enrich_items(items):
    enriched = []
    for item in items:
        stock = next((s for s in STOCKS if s["symbol"] == item["symbol"]), None)
        if stock:
            enriched.append({
                "symbol": stock["symbol"],
                "name": stock["name"],
                "cmp": stock["cmp"],
                "change_pct": stock["change_pct"],
                "market_cap": stock["market_cap"]
            })
        else:
            enriched.append(item)
    return enriched

@router.get("")
async def get_watchlists():
    """[READY — MOCK] Returns all user watchlists with enriched items."""
    res = []
    for wl in MOCK_WATCHLISTS:
        wl_copy = dict(wl)
        wl_copy["items"] = enrich_items(wl["items"])
        res.append(wl_copy)
    return ok(res)

@router.post("")
async def create_watchlist(body: CreateWatchlistIn):
    """[READY — MOCK] Creates a new watchlist."""
    wl = {
        "id": str(uuid.uuid4()),
        "name": body.name,
        "items": [],
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    MOCK_WATCHLISTS.append(wl)
    return ok(wl)

@router.put("/{id}")
async def rename_watchlist(id: str, body: CreateWatchlistIn):
    """[READY — MOCK] Renames a watchlist."""
    for wl in MOCK_WATCHLISTS:
        if wl["id"] == id:
            wl["name"] = body.name
            return ok(wl)
    raise HTTPException(404, "Watchlist not found")

@router.delete("/{id}")
async def delete_watchlist(id: str):
    """[READY — MOCK] Deletes a watchlist."""
    global MOCK_WATCHLISTS
    MOCK_WATCHLISTS = [w for w in MOCK_WATCHLISTS if w["id"] != id]
    return ok({"deleted": id})

@router.post("/{id}/items")
async def add_item(id: str, body: AddItemIn):
    """[READY — MOCK] Adds a stock to a watchlist."""
    for wl in MOCK_WATCHLISTS:
        if wl["id"] == id:
            # Check if stock exists in mock DB
            stock = next((s for s in STOCKS if s["symbol"].upper() == body.symbol.upper()), None)
            if not stock:
                raise HTTPException(404, "Stock symbol not found")
                
            # Prevent duplicates
            if body.symbol.upper() not in [i["symbol"] for i in wl["items"]]:
                wl["items"].append({"symbol": body.symbol.upper()})
            return ok(wl)
    raise HTTPException(404, "Watchlist not found")

@router.delete("/{id}/items/{symbol}")
async def remove_item(id: str, symbol: str):
    """[READY — MOCK] Removes a stock from a watchlist."""
    for wl in MOCK_WATCHLISTS:
        if wl["id"] == id:
            wl["items"] = [i for i in wl["items"] if i["symbol"] != symbol.upper()]
            return ok(wl)
    raise HTTPException(404, "Watchlist not found")
