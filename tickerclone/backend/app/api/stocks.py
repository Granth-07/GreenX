# backend/app/api/stocks.py
# [READY — MOCK] — Stock endpoints
from fastapi import APIRouter, HTTPException
from app.schemas.common import ok, err
from app.mock.stocks import STOCKS
from app.utils.pagination import paginate

router = APIRouter()

def get_stock_by_symbol(symbol: str):
    stock = next((s for s in STOCKS if s["symbol"].upper() == symbol.upper()), None)
    if not stock:
        raise HTTPException(status_code=404, detail=f"Stock {symbol} not found")
    return stock

@router.get("")
async def list_stocks(page: int = 1, per_page: int = 50, exchange: str = "NSE"):
    """[READY — MOCK] Returns paginated stock list."""
    paginated, meta = paginate(STOCKS, page, per_page)
    return ok(paginated, meta=meta)

@router.get("/{symbol}")
async def get_stock(symbol: str):
    """[READY — MOCK] Returns stock profile for given symbol."""
    stock = get_stock_by_symbol(symbol)
    return ok(stock)

@router.get("/{symbol}/financials")
async def get_financials(symbol: str, type: str = "income", period: str = "annual"):
    """[READY — MOCK] Returns income/balance/cashflow statement."""
    stock = get_stock_by_symbol(symbol)
    fins = stock.get("financials", {})
    key = f"{type}_{period}"
    return ok(fins.get(key, []))

@router.get("/{symbol}/ratios")
async def get_ratios(symbol: str):
    """[READY — MOCK] Returns key financial ratios."""
    stock = get_stock_by_symbol(symbol)
    return ok(stock.get("ratios", {}))

@router.get("/{symbol}/peers")
async def get_peers(symbol: str):
    """[READY — MOCK] Returns peer stocks for comparison."""
    stock = get_stock_by_symbol(symbol)
    return ok(stock.get("peers", []))

@router.get("/{symbol}/news")
async def get_news(symbol: str):
    """[READY — MOCK] Returns latest news for stock."""
    stock = get_stock_by_symbol(symbol)
    return ok(stock.get("news", []))

@router.get("/{symbol}/shareholding")
async def get_shareholding(symbol: str):
    """[READY — MOCK] Returns shareholding pattern (quarterly)."""
    stock = get_stock_by_symbol(symbol)
    return ok(stock.get("shareholding", []))
