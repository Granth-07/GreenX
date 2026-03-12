# app/services/screener_engine.py
from typing import Any
from app.mock.stocks import STOCKS  # This will be created in next phase


def run_screener(filters: list[dict], sort_by: str = "market_cap", sort_dir: str = "desc", page: int = 1, per_page: int = 50) -> tuple[list[dict], dict]:
    """
    Pure Python filter engine that runs over the in-memory mock stock list.
    """
    results = []

    for stock in STOCKS:
        passed = True
        for f in filters:
            field = f.get("field")
            op = f.get("op")
            val = f.get("value")

            # Basic missing field check
            if field not in stock or stock[field] is None:
                passed = False
                break
                
            stock_val = stock[field]

            try:
                if op == "gte":
                    if float(stock_val) < float(val):
                        passed = False
                elif op == "lte":
                    if float(stock_val) > float(val):
                        passed = False
                elif op == "eq":
                    # type loose equality
                    if str(stock_val).lower() != str(val).lower():
                        passed = False
                elif op == "between":
                    val2 = f.get("value2")
                    if float(stock_val) < float(val) or float(stock_val) > float(val2):
                        passed = False
                elif op == "in":
                    if stock_val not in val:
                        passed = False
            except (ValueError, TypeError):
                passed = False

            if not passed:
                break
        
        if passed:
            results.append(stock)

    # Sort results
    reverse = sort_dir.lower() == "desc"
    results.sort(
        key=lambda x: float(x.get(sort_by) or -9999999 if isinstance(x.get(sort_by), (int, float)) else str(x.get(sort_by) or "")),
        reverse=reverse
    )

    # Paginate
    total = len(results)
    start = (page - 1) * per_page
    end = start + per_page
    paginated = results[start:end]

    meta = {
        "page": page,
        "per_page": per_page,
        "total": total,
        "filters_applied": len(filters)
    }

    return paginated, meta


def get_filter_definitions() -> list[dict]:
    """Returns definitions of all allowed screener filters for the frontend UI."""
    return [
        {"field": "market_cap", "label": "Market Cap", "type": "range", "unit": "Cr", "min": 0, "max": 2000000, "group": "Valuation"},
        {"field": "pe", "label": "P/E Ratio", "type": "range", "unit": "x", "min": 0, "max": 200, "group": "Valuation"},
        {"field": "pb", "label": "P/B Ratio", "type": "range", "unit": "x", "min": 0, "max": 50, "group": "Valuation"},
        {"field": "roce", "label": "ROCE", "type": "range", "unit": "%", "min": -50, "max": 100, "group": "Profitability"},
        {"field": "roe", "label": "ROE", "type": "range", "unit": "%", "min": -50, "max": 100, "group": "Profitability"},
        {"field": "de", "label": "Debt to Equity", "type": "range", "unit": "x", "min": 0, "max": 10, "group": "Financial Health"},
        {"field": "div_yield", "label": "Dividend Yield", "type": "range", "unit": "%", "min": 0, "max": 15, "group": "Dividends"},
        {"field": "pat_margin", "label": "PAT Margin", "type": "range", "unit": "%", "min": -50, "max": 50, "group": "Profitability"},
        {"field": "sector", "label": "Sector", "type": "select", "options": ["Financial Services", "IT", "Energy", "FMCG", "Automobile", "Healthcare", "Metals", "Telecom"], "group": "Overview"},
    ]
