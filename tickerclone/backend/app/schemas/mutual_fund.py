# app/schemas/mutual_fund.py
from pydantic import BaseModel


class MFListItem(BaseModel):
    id: str
    scheme_code: str
    name: str
    amc: str
    category: str
    sub_category: str | None = None
    nav: float | None = None
    aum: float | None = None
    expense_ratio: float | None = None
    rating: int | None = None
    risk_level: str | None = None
    returns_1y: float | None = None
    returns_3y: float | None = None
    returns_5y: float | None = None


class MFOut(MFListItem):
    fund_manager: str | None = None
    benchmark: str | None = None
    launch_date: str | None = None
    min_sip: float | None = None
    min_lumpsum: float | None = None
    exit_load: str | None = None
    returns_1m: float | None = None
    returns_3m: float | None = None
    returns_6m: float | None = None
    sharpe_ratio: float | None = None
    std_dev: float | None = None


class MFHoldingOut(BaseModel):
    rank: int
    stock_symbol: str
    stock_name: str
    weight_pct: float
    value_cr: float | None = None
    sector: str | None = None


class MFReturnsOut(BaseModel):
    period: str
    fund_return: float
    benchmark_return: float | None = None
    category_avg: float | None = None


class MFScreenerRequest(BaseModel):
    filters: list[dict] = []
    sort_by: str = "aum"
    sort_dir: str = "desc"
    page: int = 1
    per_page: int = 50
