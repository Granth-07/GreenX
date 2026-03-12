# app/schemas/watchlist.py
from pydantic import BaseModel


class CreateWatchlistIn(BaseModel):
    name: str


class AddItemIn(BaseModel):
    symbol: str


class WatchlistItemOut(BaseModel):
    symbol: str
    name: str | None = None
    cmp: float | None = None
    change_pct: float | None = None
    market_cap: float | None = None


class WatchlistOut(BaseModel):
    id: str
    name: str
    items: list[WatchlistItemOut] = []
    created_at: str
