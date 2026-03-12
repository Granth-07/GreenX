# app/schemas/market.py
from pydantic import BaseModel


class SparklinePoint(BaseModel):
    t: str     # ISO timestamp
    v: float   # value


class IndexOut(BaseModel):
    name: str
    symbol: str
    value: float
    change: float
    change_pct: float
    sparkline: list[float] = []


class MMIOut(BaseModel):
    score: float
    zone: str           # Extreme Fear | Fear | Neutral | Greed | Extreme Greed
    description: str
    history: list[dict] = []   # [{date, score}]


class MoverOut(BaseModel):
    symbol: str
    name: str
    cmp: float
    change: float
    change_pct: float
    volume: int | None = None
    market_cap: float | None = None


class SectorOut(BaseModel):
    name: str
    change_pct: float
    stocks_count: int | None = None


class FiiDiiRow(BaseModel):
    date: str
    fii_net: float    # in Crores (positive = buy, negative = sell)
    dii_net: float


class FiftyTwoWItem(BaseModel):
    symbol: str
    name: str
    cmp: float
    week_52_high: float | None = None
    week_52_low: float | None = None
    type: str    # high | low
