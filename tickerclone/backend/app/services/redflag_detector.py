# app/services/redflag_detector.py
import uuid


def detect_redflags(holdings: list[dict]) -> list[dict]:
    """
    Rule-based engine to detect portfolio red flags.
    Returns a list of flags with HIGH/MEDIUM/LOW severity.
    """
    flags = []
    if not holdings:
        return flags

    # 1. Single stock concentration > 25%
    for h in holdings:
        if h.get("weight_pct", 0) > 25:
            flags.append({
                "id": str(uuid.uuid4()),
                "severity": "HIGH",
                "title": f"High Concentration in {h['symbol']}",
                "description": f"This stock makes up {h['weight_pct']:.1f}% of your portfolio. Consider diversifying to reduce single-stock risk.",
                "affected_symbols": [h['symbol']]
            })
            
    # 2. Techically weak (Below 200d SMA)
    weak_stocks = []
    for h in holdings:
        stock = h.get("_stock_obj", {})
        if stock and not stock.get("above_200d_sma", True):
            weak_stocks.append(h['symbol'])
            
    if weak_stocks:
        flags.append({
            "id": str(uuid.uuid4()),
            "severity": "MEDIUM",
            "title": "Technically Weak Holdings",
            "description": "Some of your holdings are trading below their 200-day Simple Moving Average, indicating a long-term bearish trend.",
            "affected_symbols": weak_stocks
        })

    # 3. High Valuation (PE > 50)
    expensive = []
    for h in holdings:
        stock = h.get("_stock_obj", {})
        if stock and stock.get("pe", 0) > 50:
            expensive.append(h['symbol'])
            
    if expensive:
        flags.append({
            "id": str(uuid.uuid4()),
            "severity": "LOW",
            "title": "High Valuation Alert",
            "description": "These holdings are trading at a Price-to-Earnings ratio above 50, which may indicate they are overvalued.",
            "affected_symbols": expensive
        })

    # 4. Sector Concentration > 40%
    sector_weights = {}
    for h in holdings:
        sector = h.get("sector", "Unknown")
        sector_weights[sector] = sector_weights.get(sector, 0) + h.get("weight_pct", 0)
        
    for sector, weight in sector_weights.items():
        if weight > 40 and sector != "Unknown":
            flags.append({
                "id": str(uuid.uuid4()),
                "severity": "HIGH",
                "title": f"Sector Concentration: {sector}",
                "description": f"Your portfolio is heavily allocated ({weight:.1f}%) to the {sector} sector. An industry downturn could severely impact your returns.",
                "affected_symbols": [h['symbol'] for h in holdings if h.get('sector') == sector]
            })

    return flags
