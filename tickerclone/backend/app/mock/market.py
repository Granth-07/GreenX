# app/mock/market.py
from app.utils.date_utils import today, n_days_ago
from datetime import timezone, datetime, timedelta

def generate_sparkline(base_val, volatility=0.01):
    points = []
    current = base_val
    now = datetime.now(timezone.utc)
    for i in range(20):
        t = (now - timedelta(minutes=(20-i)*15)).isoformat()
        import random
        change = current * random.uniform(-volatility, volatility)
        current += change
        points.append(round(current, 2))
    return points

INDICES = [
    {
        "name": "Nifty 50",
        "symbol": "^NSEI",
        "value": 22450.20,
        "change": 125.40,
        "change_pct": 0.56,
        "sparkline": generate_sparkline(22300)
    },
    {
        "name": "Sensex",
        "symbol": "^BSESN",
        "value": 73850.15,
        "change": 420.30,
        "change_pct": 0.57,
        "sparkline": generate_sparkline(73400)
    },
    {
        "name": "Nifty Bank",
        "symbol": "^NSEBANK",
        "value": 47650.80,
        "change": -120.50,
        "change_pct": -0.25,
        "sparkline": generate_sparkline(47800)
    },
    {
        "name": "Nifty IT",
        "symbol": "^CNXIT",
        "value": 37240.50,
        "change": 540.20,
        "change_pct": 1.47,
        "sparkline": generate_sparkline(36700)
    },
    {
        "name": "Nifty Midcap 100",
        "symbol": "^NSEMDCP50",
        "value": 49850.25,
        "change": 320.10,
        "change_pct": 0.65,
        "sparkline": generate_sparkline(49500)
    }
]

MOVERS = {
    "top_gainers": [
        {"symbol": "SUZLON", "name": "Suzlon Energy", "cmp": 42.50, "change": 1.25, "change_pct": 3.03, "volume": 125000000},
        {"symbol": "RELIANCE", "name": "Reliance Ind", "cmp": 2854.75, "change": 54.25, "change_pct": 1.93, "volume": 8500400},
        {"symbol": "SBIN", "name": "State Bank of India", "cmp": 780.40, "change": 15.20, "change_pct": 1.98, "volume": 21000000}
    ],
    "top_losers": [
        {"symbol": "IRFC", "name": "Indian Railway Fin", "cmp": 145.20, "change": -6.80, "change_pct": -4.47, "volume": 45000000},
        {"symbol": "WIPRO", "name": "Wipro Ltd", "cmp": 485.20, "change": -6.90, "change_pct": -1.40, "volume": 5800000},
        {"symbol": "HDFCBANK", "name": "HDFC Bank", "cmp": 1450.25, "change": -14.85, "change_pct": -1.01, "volume": 15500400}
    ],
    "most_active": [
        {"symbol": "SUZLON", "name": "Suzlon Energy", "cmp": 42.50, "change": 1.25, "change_pct": 3.03, "volume": 125000000},
        {"symbol": "IRFC", "name": "Indian Railway Fin", "cmp": 145.20, "change": -6.80, "change_pct": -4.47, "volume": 45000000},
        {"symbol": "SBIN", "name": "State Bank of India", "cmp": 780.40, "change": 15.20, "change_pct": 1.98, "volume": 21000000}
    ]
}

SECTORS = [
    {"name": "IT", "change_pct": 1.47, "stocks_count": 50},
    {"name": "Energy", "change_pct": 0.85, "stocks_count": 45},
    {"name": "Financial Services", "change_pct": -0.25, "stocks_count": 85},
    {"name": "FMCG", "change_pct": 0.15, "stocks_count": 60},
    {"name": "Automobile", "change_pct": 1.10, "stocks_count": 40},
    {"name": "Metals", "change_pct": 0.45, "stocks_count": 35},
    {"name": "Healthcare", "change_pct": 0.60, "stocks_count": 55},
]

def generate_fiidii():
    data = []
    base_date = today()
    import random
    for i in range(30, -1, -1):
        d = base_date - timedelta(days=i)
        if d.weekday() >= 5: # Skip weekends
            continue
        data.append({
            "date": d.isoformat(),
            "fii_net": round(random.uniform(-3000, 3000), 2),
            "dii_net": round(random.uniform(-1000, 4000), 2),
        })
    return data

FIIDII = generate_fiidii()

FIFTY_TWO_W = {
    "high": [
        {"symbol": "RELIANCE", "name": "Reliance Ind", "cmp": 2854.75, "week_52_high": 2860.0, "type": "high"},
        {"symbol": "TCS", "name": "Tata Consultancy Services", "cmp": 4125.60, "week_52_high": 4250.0, "type": "high"}
    ],
    "low": [
        {"symbol": "HDFCBANK", "name": "HDFC Bank", "cmp": 1450.25, "week_52_low": 1360.0, "type": "low"},
        {"symbol": "WIPRO", "name": "Wipro Ltd", "cmp": 485.20, "week_52_low": 352.0, "type": "low"}
    ]
}
