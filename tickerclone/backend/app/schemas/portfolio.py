# app/schemas/portfolio.py
from pydantic import BaseModel


class AddHoldingIn(BaseModel):
    symbol: str
    quantity: int
    avg_price: float
    buy_date: str | None = None


class UpdateHoldingIn(BaseModel):
    quantity: int | None = None
    avg_price: float | None = None
    buy_date: str | None = None


class HoldingOut(BaseModel):
    id: str
    symbol: str
    name: str | None = None
    quantity: int
    avg_price: float
    buy_date: str | None = None
    cmp: float | None = None
    current_value: float | None = None
    invested_value: float | None = None
    pnl: float | None = None
    pnl_pct: float | None = None
    day_change_pct: float | None = None
    sector: str | None = None
    weight_pct: float | None = None


class PortfolioSummaryOut(BaseModel):
    total_invested: float = 0.0
    current_value: float = 0.0
    total_pnl: float = 0.0
    total_pnl_pct: float = 0.0
    day_pnl: float = 0.0
    holdings_count: int = 0


class PortfolioOut(BaseModel):
    summary: PortfolioSummaryOut
    holdings: list[HoldingOut] = []


class ScoreDimension(BaseModel):
    name: str
    score: float
    max_score: float = 25.0
    description: str = ""


class ScoreOut(BaseModel):
    total: float
    max: float = 100.0
    grade: str   # A / B / C / D
    dimensions: list[ScoreDimension] = []


class RedFlagOut(BaseModel):
    id: str
    severity: str    # HIGH | MEDIUM | LOW
    title: str
    description: str
    affected_symbols: list[str] = []
