# app/services/search_service.py
from app.mock.stocks import STOCKS
from app.mock.mutual_funds import MUTUAL_FUNDS


def search_all(query: str, limit: int = 5) -> dict:
    q = query.lower()
    
    # 1. Search stocks (match symbol start, then symbol substr, then name)
    stock_results = []
    
    # Exact start match on symbol is highest priority
    for s in STOCKS:
        if s["symbol"].lower().startswith(q):
            stock_results.append(s)
            
    # Then substring matches
    for s in STOCKS:
        if s not in stock_results:
            if q in s["symbol"].lower() or q in s["name"].lower():
                stock_results.append(s)
                
    # 2. Search MFs (match scheme_code start, then name or AMC)
    mf_results = []
    for m in MUTUAL_FUNDS:
        if m["scheme_code"].lower().startswith(q) or q in m["name"].lower() or q in m["amc"].lower():
            mf_results.append(m)
            
    # Format results
    def format_stock(s):
        return {
            "type": "stock",
            "symbol": s["symbol"],
            "name": s["name"],
            "exchange": s["exchange"]
        }
        
    def format_mf(m):
        return {
            "type": "mf",
            "symbol": m["scheme_code"],
            "name": m["name"],
            "exchange": "MF"
        }
    
    return {
        "stocks": [format_stock(s) for s in stock_results[:limit]],
        "mutual_funds": [format_mf(m) for m in mf_results[:limit]]
    }
