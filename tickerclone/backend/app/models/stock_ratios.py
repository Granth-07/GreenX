# app/models/stock_ratios.py
import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Float, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class StockRatios(Base):
    __tablename__ = "stock_ratios"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    stock_id: Mapped[str] = mapped_column(String(36), ForeignKey("stocks.id"), nullable=False, index=True)
    symbol: Mapped[str] = mapped_column(String(30), nullable=False, unique=True, index=True)

    pe: Mapped[float | None] = mapped_column(Float)            # Price/Earnings
    pb: Mapped[float | None] = mapped_column(Float)            # Price/Book
    ev_ebitda: Mapped[float | None] = mapped_column(Float)
    ps: Mapped[float | None] = mapped_column(Float)            # Price/Sales
    roce: Mapped[float | None] = mapped_column(Float)          # Return on Capital Employed %
    roe: Mapped[float | None] = mapped_column(Float)           # Return on Equity %
    roa: Mapped[float | None] = mapped_column(Float)
    de: Mapped[float | None] = mapped_column(Float)            # Debt/Equity
    current_ratio: Mapped[float | None] = mapped_column(Float)
    eps: Mapped[float | None] = mapped_column(Float)
    div_yield: Mapped[float | None] = mapped_column(Float)     # Dividend Yield %
    pat_margin: Mapped[float | None] = mapped_column(Float)    # PAT margin %
    asset_turnover: Mapped[float | None] = mapped_column(Float)
    interest_coverage: Mapped[float | None] = mapped_column(Float)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
