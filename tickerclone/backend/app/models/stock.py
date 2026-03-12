# app/models/stock.py
import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Float, DateTime, BigInteger, JSON, Boolean
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class Stock(Base):
    __tablename__ = "stocks"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    symbol: Mapped[str] = mapped_column(String(30), nullable=False, unique=True, index=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    exchange: Mapped[str] = mapped_column(String(10), nullable=False, default="NSE")
    sector: Mapped[str | None] = mapped_column(String(100))
    industry: Mapped[str | None] = mapped_column(String(100))
    isin: Mapped[str | None] = mapped_column(String(20))

    # Price data
    cmp: Mapped[float | None] = mapped_column(Float)
    prev_close: Mapped[float | None] = mapped_column(Float)
    change_pct: Mapped[float | None] = mapped_column(Float)
    market_cap: Mapped[float | None] = mapped_column(Float)  # in Crores
    week_52_high: Mapped[float | None] = mapped_column(Float)
    week_52_low: Mapped[float | None] = mapped_column(Float)
    volume: Mapped[int | None] = mapped_column(BigInteger)
    avg_volume: Mapped[int | None] = mapped_column(BigInteger)
    above_200d_sma: Mapped[bool] = mapped_column(Boolean, default=True)

    # Metadata
    badges: Mapped[list | None] = mapped_column(JSON)  # e.g. ["Large Cap", "Dividend Payer"]
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    def __repr__(self) -> str:
        return f"<Stock {self.symbol} @ ₹{self.cmp}>"
