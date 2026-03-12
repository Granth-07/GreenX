# app/mock/portfolio.py
import uuid
from app.mock.stocks import STOCKS

DEMO_PORTFOLIO_HOLDINGS = [
    {
        "id": "h1",
        "symbol": "RELIANCE",
        "quantity": 50,
        "avg_price": 2400.0,
        "buy_date": "2023-01-15",
    },
    {
        "id": "h2",
        "symbol": "TCS",
        "quantity": 25,
        "avg_price": 3500.0,
        "buy_date": "2023-03-10",
    },
    {
        "id": "h3",
        "symbol": "HDFCBANK",
        "quantity": 100,
        "avg_price": 1600.0,
        "buy_date": "2023-05-20",
    },
    {
        "id": "h4",
        "symbol": "INFY",
        "quantity": 40,
        "avg_price": 1400.0,
        "buy_date": "2023-08-05",
    },
    {
        "id": "h5",
        "symbol": "BAJFINANCE",
        "quantity": 10,
        "avg_price": 6500.0,
        "buy_date": "2023-10-12",
    },
    {
        "id": "h6",
        "symbol": "ITC",
        "quantity": 200,
        "avg_price": 350.0,
        "buy_date": "2023-11-25",
    },
    {
        "id": "h7",
        "symbol": "SBIN",
        "quantity": 150,
        "avg_price": 600.0,
        "buy_date": "2024-01-10",
    },
    {
        "id": "h8",
        "symbol": "WIPRO",
        "quantity": 100,
        "avg_price": 400.0,
        "buy_date": "2024-02-15",
    }
]

def get_demo_portfolio():
    """Dynamically enriches the mock holdings with live mock stock data."""
    holdings = []
    total_invested = 0.0
    current_value = 0.0
    day_pnl = 0.0
    
    # 1. First pass enrichment
    for h in DEMO_PORTFOLIO_HOLDINGS:
        stock = next((s for s in STOCKS if s["symbol"] == h["symbol"]), None)
        if not stock:
            continue
            
        qty = h["quantity"]
        avg = h["avg_price"]
        cmp = stock["cmp"]
        
        invested = qty * avg
        current = qty * cmp
        
        # Approximate day pnl
        day_pnl += qty * (cmp - stock["prev_close"])
        
        total_invested += invested
        current_value += current
        
        h_enriched = {
            "id": h["id"],
            "symbol": h["symbol"],
            "name": stock["name"],
            "quantity": qty,
            "avg_price": avg,
            "buy_date": h["buy_date"],
            "cmp": cmp,
            "current_value": current,
            "invested_value": invested,
            "pnl": current - invested,
            "pnl_pct": ((current - invested) / invested * 100) if invested else 0,
            "day_change_pct": stock["change_pct"],
            "sector": stock["sector"],
            "_stock_obj": stock  # Hidden reference for the scoring engine
        }
        holdings.append(h_enriched)
        
    # 2. Add weight_pct
    for h in holdings:
        h["weight_pct"] = (h["current_value"] / current_value * 100) if current_value else 0
        
    summary = {
        "total_invested": round(total_invested, 2),
        "current_value": round(current_value, 2),
        "total_pnl": round(current_value - total_invested, 2),
        "total_pnl_pct": round(((current_value - total_invested) / total_invested * 100) if total_invested else 0, 2),
        "day_pnl": round(day_pnl, 2),
        "holdings_count": len(holdings)
    }
    
    return {"summary": summary, "holdings": holdings}
