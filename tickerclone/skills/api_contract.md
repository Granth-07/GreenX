---
description: API contract enforcement for Agent 2 — TickerClone backend
---

# API Contract Skill — TickerClone Agent 2

## Standard Response Envelope
**EVERY endpoint must return this shape:**
```python
{
    "success": True,
    "data": {},          # actual payload
    "meta": {            # pagination / extras
        "page": 1,
        "per_page": 50,
        "total": 0
    },
    "error": None,
    "timestamp": "2026-03-13T00:00:00Z"  # always UTC ISO 8601
}
```

## Helper function (copy into every router file)
```python
from datetime import datetime, timezone

def ok(data, meta=None):
    return {
        "success": True,
        "data": data,
        "meta": meta or {},
        "error": None,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
```

## Endpoint Status Tags
Update `docs/API_SPEC.md` BEFORE writing implementation:
- `[PLANNED]` → scoped, not started
- `[IN PROGRESS]` → being built
- `[READY — MOCK]` → returns hardcoded data, Agent 1 can wire
- `[READY]` → fully tested with real data

## Env Var Rule
Declare in BOTH `.env.example` AND `docs/ENV_SPEC.md` before writing code that uses it.

## Market Data Rule
External API calls ONLY in `backend/app/tasks/` (Celery).
Request handlers (`backend/app/api/`) serve from Redis or PostgreSQL only.

## Pagination Pattern
```python
@router.get("")
async def list_items(page: int = 1, per_page: int = 50):
    offset = (page - 1) * per_page
    # ... query ...
    return ok(items, meta={"page": page, "per_page": per_page, "total": total})
```

## Error Handling Pattern
```python
from fastapi import HTTPException

raise HTTPException(status_code=404, detail="Stock not found")
# FastAPI handles → {"detail": "Stock not found"}
# Add global exception handler in main.py to wrap in our envelope
```
