# app/services/portfolio_scorer.py
from typing import Any


def calculate_portfolio_score(holdings: list[dict], portfolio_summary: dict) -> dict:
    """
    Calculates a 0-100 score based on 4 dimensions: Diversification, Quality, Valuation, Momentum.
    """
    if not holdings:
        return {
            "total": 0,
            "max": 100,
            "grade": "N/A",
            "dimensions": [
                {"name": "Diversification", "score": 0, "max_score": 25, "description": "No holdings"},
                {"name": "Quality", "score": 0, "max_score": 25, "description": "No holdings"},
                {"name": "Valuation", "score": 0, "max_score": 25, "description": "No holdings"},
                {"name": "Momentum", "score": 0, "max_score": 25, "description": "No holdings"},
            ]
        }

    # 1. Diversification (Max 25)
    # Penalize if single stock > 25% or single sector > 40%
    div_score = 25.0
    sector_weights = {}
    for h in holdings:
        sector = h.get("sector", "Unknown")
        sector_weights[sector] = sector_weights.get(sector, 0) + h.get("weight_pct", 0)
        
        if h.get("weight_pct", 0) > 25:
            div_score -= 5.0
            
    for weight in sector_weights.values():
        if weight > 40:
            div_score -= 5.0

    div_score = max(0.0, div_score)

    # 2. Quality (Max 25)
    # Reward ROCE > 15%, Positive PAT margin, Low D/E
    qual_score = 15.0  # Base
    for h in holdings:
        stock = h.get("_stock_obj", {})
        if stock.get("roce", 0) > 15:
            qual_score += min(10.0 / len(holdings), 2.0)
        if stock.get("de", 1) > 2:
            qual_score -= min(10.0 / len(holdings), 2.0)
            
    qual_score = min(25.0, max(0.0, qual_score))

    # 3. Valuation (Max 25)
    # Penalize extreme PE > 50
    val_score = 25.0
    for h in holdings:
        stock = h.get("_stock_obj", {})
        pe = stock.get("pe", 0)
        if pe > 50:
            val_score -= min(10.0 / len(holdings), 3.0)
        elif 0 < pe < 25:
            val_score += min(5.0 / len(holdings), 1.0)
            
    val_score = min(25.0, max(0.0, val_score))

    # 4. Momentum (Max 25)
    # Reward stocks trading above 200d SMA
    mom_score = 10.0
    for h in holdings:
        stock = h.get("_stock_obj", {})
        if stock.get("above_200d_sma", False):
            mom_score += min(15.0 / len(holdings), 3.0)
            
    mom_score = min(25.0, max(0.0, mom_score))

    total = int(div_score + qual_score + val_score + mom_score)
    
    grade = "A"
    if total < 50:
        grade = "D"
    elif total < 70:
        grade = "C"
    elif total < 85:
        grade = "B"

    return {
        "total": total,
        "max": 100,
        "grade": grade,
        "dimensions": [
            {"name": "Diversification", "score": round(div_score, 1), "max_score": 25, "description": "Sector and asset allocation balance"},
            {"name": "Quality", "score": round(qual_score, 1), "max_score": 25, "description": "Profitability and debt metrics"},
            {"name": "Valuation", "score": round(val_score, 1), "max_score": 25, "description": "P/E and relative valuation vs peers"},
            {"name": "Momentum", "score": round(mom_score, 1), "max_score": 25, "description": "Price trends and moving averages"},
        ]
    }
