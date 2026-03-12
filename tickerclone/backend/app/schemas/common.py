# app/schemas/common.py
from typing import Generic, TypeVar, Any
from datetime import datetime, timezone
from pydantic import BaseModel, field_serializer

T = TypeVar("T")


class PaginationMeta(BaseModel):
    page: int = 1
    per_page: int = 50
    total: int = 0


class APIResponse(BaseModel, Generic[T]):
    success: bool = True
    data: T | None = None
    meta: dict[str, Any] = {}
    error: str | None = None
    timestamp: str = ""

    def model_post_init(self, __context: Any) -> None:
        if not self.timestamp:
            self.timestamp = datetime.now(timezone.utc).isoformat()


def ok(data: Any, meta: dict | None = None) -> dict:
    """Standard API success response envelope."""
    return {
        "success": True,
        "data": data,
        "meta": meta or {},
        "error": None,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


def err(message: str, status_code: int = 400) -> dict:
    """Standard API error response envelope."""
    return {
        "success": False,
        "data": None,
        "meta": {},
        "error": message,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
