# app/utils/pagination.py
from typing import Any


def paginate(items: list[Any], page: int = 1, per_page: int = 50) -> tuple[list[Any], dict[str, int]]:
    """
    Paginates a list of items and returns the paginated list and metadata.
    """
    page = max(1, page)
    per_page = max(1, min(per_page, 100))  # Cap at 100
    
    total = len(items)
    start_idx = (page - 1) * per_page
    end_idx = start_idx + per_page
    
    paginated_items = items[start_idx:end_idx]
    
    meta = {
        "page": page,
        "per_page": per_page,
        "total": total
    }
    
    return paginated_items, meta
