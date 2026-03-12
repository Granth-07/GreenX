# app/models/mutual_fund.py
import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Float, DateTime, Integer, JSON, Boolean
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class MutualFund(Base):
    __tablename__ = "mutual_funds"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    scheme_code: Mapped[str] = mapped_column(String(20), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(300), nullable=False)
    amc: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    category: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    sub_category: Mapped[str | None] = mapped_column(String(100))

    # Fund stats
    nav: Mapped[float | None] = mapped_column(Float)
    aum: Mapped[float | None] = mapped_column(Float)          # in Crores
    expense_ratio: Mapped[float | None] = mapped_column(Float)
    rating: Mapped[int | None] = mapped_column(Integer)       # 1-5 stars
    fund_manager: Mapped[str | None] = mapped_column(String(200))
    benchmark: Mapped[str | None] = mapped_column(String(200))
    launch_date: Mapped[str | None] = mapped_column(String(20))
    min_sip: Mapped[float | None] = mapped_column(Float)
    min_lumpsum: Mapped[float | None] = mapped_column(Float)
    exit_load: Mapped[str | None] = mapped_column(String(200))

    # Returns (annualised %)
    returns_1m: Mapped[float | None] = mapped_column(Float)
    returns_3m: Mapped[float | None] = mapped_column(Float)
    returns_6m: Mapped[float | None] = mapped_column(Float)
    returns_1y: Mapped[float | None] = mapped_column(Float)
    returns_3y: Mapped[float | None] = mapped_column(Float)
    returns_5y: Mapped[float | None] = mapped_column(Float)

    # Risk
    risk_level: Mapped[str | None] = mapped_column(String(30))   # Low/Moderate/High/Very High
    sharpe_ratio: Mapped[float | None] = mapped_column(Float)
    std_dev: Mapped[float | None] = mapped_column(Float)

    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
