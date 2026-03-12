# app/schemas/screener.py
from typing import Any
from pydantic import BaseModel


class FilterDef(BaseModel):
    field: str
    label: str
    type: str           # range | select | boolean
    unit: str | None = None
    min: float | None = None
    max: float | None = None
    options: list[str] = []
    group: str | None = None


class FilterCondition(BaseModel):
    field: str
    op: str             # gte | lte | eq | in | between
    value: Any = None
    value2: Any = None  # for 'between'


class ScreenerRunRequest(BaseModel):
    filters: list[FilterCondition] = []
    sort_by: str = "market_cap"
    sort_dir: str = "desc"
    page: int = 1
    per_page: int = 50


class SaveScreenRequest(BaseModel):
    name: str
    filters: list[FilterCondition] = []
    sort_by: str = "market_cap"
    sort_dir: str = "desc"
    screen_type: str = "stocks"


class SavedScreenOut(BaseModel):
    id: str
    name: str
    filters: list[dict] = []
    sort_by: str
    sort_dir: str
    screen_type: str
    created_at: str
