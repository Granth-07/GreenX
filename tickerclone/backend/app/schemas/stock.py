# app/schemas/stock.py
from typing import Any
from pydantic import BaseModel


class StockListItem(BaseModel):
    symbol: str
    name: str
    exchange: str
    sector: str | None = None
    cmp: float | None = None
    change_pct: float | None = None
    market_cap: float | None = None
    pe: float | None = None
    pb: float | None = None
    roce: float | None = None
    roe: float | None = None
    de: float | None = None
    div_yield: float | None = None
    eps: float | None = None
    week_52_high: float | None = None
    week_52_low: float | None = None
    above_200d_sma: bool = True
    badges: list[str] = []


class StockOut(StockListItem):
    industry: str | None = None
    isin: str | None = None
    prev_close: float | None = None
    volume: int | None = None
    avg_volume: int | None = None
    pat_margin: float | None = None
    about: str | None = None


class FinancialsRow(BaseModel):
    period: str
    revenue: float | None = None
    gross_profit: float | None = None
    ebitda: float | None = None
    pat: float | None = None
    eps: float | None = None
    total_assets: float | None = None
    total_equity: float | None = None
    total_debt: float | None = None
    cash: float | None = None
    operating_cf: float | None = None
    investing_cf: float | None = None
    free_cf: float | None = None


class RatiosOut(BaseModel):
    pe: float | None = None
    pb: float | None = None
    ev_ebitda: float | None = None
    ps: float | None = None
    roce: float | None = None
    roe: float | None = None
    roa: float | None = None
    de: float | None = None
    current_ratio: float | None = None
    eps: float | None = None
    div_yield: float | None = None
    pat_margin: float | None = None
    interest_coverage: float | None = None


class PeerOut(BaseModel):
    symbol: str
    name: str
    cmp: float | None = None
    market_cap: float | None = None
    pe: float | None = None
    roce: float | None = None
    roe: float | None = None


class ShareholdingQuarter(BaseModel):
    quarter: str
    promoter: float | None = None
    fii: float | None = None
    dii: float | None = None
    public: float | None = None


class NewsItem(BaseModel):
    id: str
    title: str
    source: str
    url: str
    published_at: str
    sentiment: str | None = None   # positive | negative | neutral
