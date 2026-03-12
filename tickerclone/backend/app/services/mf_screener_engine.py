# app/services/mf_screener_engine.py
from typing import Any
from app.mock.mutual_funds import MUTUAL_FUNDS  # To be created next


def run_mf_screener(filters: list[dict], sort_by: str = "aum", sort_dir: str = "desc", page: int = 1, per_page: int = 50) -> tuple[list[dict], dict]:
    """
    Pure Python filter engine that runs over the in-memory mock mutual funds list.
    """
    results = []

    for fund in MUTUAL_FUNDS:
        passed = True
        for f in filters:
            field = f.get("field")
            op = f.get("op")
            val = f.get("value")

            if field not in fund or fund[field] is None:
                passed = False
                break
                
            fund_val = fund[field]

            try:
                if op == "gte":
                    if float(fund_val) < float(val):
                        passed = False
                elif op == "lte":
                    if float(fund_val) > float(val):
                        passed = False
                elif op == "eq":
                    if str(fund_val).lower() != str(val).lower():
                        passed = False
                elif op == "in":
                    if fund_val not in val:
                        passed = False
            except (ValueError, TypeError):
                passed = False

            if not passed:
                break
        
        if passed:
            results.append(fund)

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


def get_mf_filter_definitions() -> list[dict]:
    return [
        {"field": "aum", "label": "AUM", "type": "range", "unit": "Cr", "min": 0, "max": 200000, "group": "Size"},
        {"field": "nav", "label": "NAV", "type": "range", "unit": "₹", "min": 0, "max": 1000, "group": "Price"},
        {"field": "returns_1y", "label": "1Y Return", "type": "range", "unit": "%", "min": -50, "max": 150, "group": "Returns"},
        {"field": "returns_3y", "label": "3Y Return", "type": "range", "unit": "%", "min": -50, "max": 150, "group": "Returns"},
        {"field": "returns_5y", "label": "5Y Return", "type": "range", "unit": "%", "min": -50, "max": 150, "group": "Returns"},
        {"field": "expense_ratio", "label": "Expense Ratio", "type": "range", "unit": "%", "min": 0, "max": 3, "group": "Fees"},
        {"field": "rating", "label": "Morningstar Rating", "type": "range", "unit": "Stars", "min": 1, "max": 5, "group": "Rating"},
        {"field": "category", "label": "Category", "type": "select", "options": ["Equity", "Debt", "Hybrid", "Commodity"], "group": "General"},
    ]
