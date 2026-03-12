# backend/app/api/portfolio.py
# [READY — MOCK] — Portfolio endpoints
from fastapi import APIRouter, HTTPException
from app.schemas.portfolio import AddHoldingIn, UpdateHoldingIn
from app.schemas.common import ok, err
from app.mock.portfolio import get_demo_portfolio, DEMO_PORTFOLIO_HOLDINGS
from app.services.portfolio_scorer import calculate_portfolio_score
from app.services.redflag_detector import detect_redflags
import uuid

router = APIRouter()

@router.get("")
async def get_portfolio():
    """[READY — MOCK] Returns portfolio summary + holdings list. Auth required."""
    return ok(get_demo_portfolio())

@router.post("/holdings")
async def add_holding(body: AddHoldingIn):
    """[READY — MOCK] Adds a holding to the portfolio. Auth required."""
    h = {
        "id": str(uuid.uuid4()),
        "symbol": body.symbol.upper(),
        "quantity": body.quantity,
        "avg_price": body.avg_price,
        "buy_date": body.buy_date or "2024-01-01"
    }
    DEMO_PORTFOLIO_HOLDINGS.append(h)
    return ok(h)

@router.put("/holdings/{id}")
async def update_holding(id: str, body: UpdateHoldingIn):
    """[READY — MOCK] Updates a holding. Auth required."""
    for h in DEMO_PORTFOLIO_HOLDINGS:
        if h["id"] == id:
            if body.quantity is not None:
                h["quantity"] = body.quantity
            if body.avg_price is not None:
                h["avg_price"] = body.avg_price
            if body.buy_date is not None:
                h["buy_date"] = body.buy_date
            return ok(h)
    raise HTTPException(status_code=404, detail="Holding not found")

@router.delete("/holdings/{id}")
async def delete_holding(id: str):
    """[READY — MOCK] Deletes a holding. Auth required."""
    global DEMO_PORTFOLIO_HOLDINGS
    DEMO_PORTFOLIO_HOLDINGS.clear()
    DEMO_PORTFOLIO_HOLDINGS.extend([h for h in get_demo_portfolio()["holdings"] if h["id"] != id])
    # The actual demo uses the constant array, so let's rebuild it cleanly via index
    target_idx = next((i for i, h in enumerate(DEMO_PORTFOLIO_HOLDINGS) if h["id"] == id), None)
    if target_idx is not None:
        DEMO_PORTFOLIO_HOLDINGS.pop(target_idx)
    return ok({"deleted": id})

@router.get("/score")
async def get_score():
    """[READY — MOCK] Returns portfolio health score 0-100. Auth required."""
    portfolio = get_demo_portfolio()
    score = calculate_portfolio_score(portfolio["holdings"], portfolio["summary"])
    return ok(score)

@router.get("/redflags")
async def get_redflags():
    """[READY — MOCK] Returns rule-based red flag alerts. Auth required."""
    portfolio = get_demo_portfolio()
    flags = detect_redflags(portfolio["holdings"])
    return ok(flags)
