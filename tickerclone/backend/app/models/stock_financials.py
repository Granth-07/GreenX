# app/models/stock_financials.py
import uuid
from sqlalchemy import String, Float, BigInteger, ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class StockFinancials(Base):
    __tablename__ = "stock_financials"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    stock_id: Mapped[str] = mapped_column(String(36), ForeignKey("stocks.id"), nullable=False, index=True)
    symbol: Mapped[str] = mapped_column(String(30), nullable=False, index=True)

    # Period info
    statement_type: Mapped[str] = mapped_column(String(20), nullable=False)  # income | balance | cashflow
    period_type: Mapped[str] = mapped_column(String(20), nullable=False)     # annual | quarterly
    period_label: Mapped[str] = mapped_column(String(20), nullable=False)    # FY24, Q3FY24, etc.
    year: Mapped[int] = mapped_column(Integer, nullable=False)

    # Income statement fields (in Crores)
    revenue: Mapped[float | None] = mapped_column(Float)
    gross_profit: Mapped[float | None] = mapped_column(Float)
    ebitda: Mapped[float | None] = mapped_column(Float)
    ebit: Mapped[float | None] = mapped_column(Float)
    pat: Mapped[float | None] = mapped_column(Float)            # Profit after tax
    eps: Mapped[float | None] = mapped_column(Float)

    # Balance sheet fields
    total_assets: Mapped[float | None] = mapped_column(Float)
    total_equity: Mapped[float | None] = mapped_column(Float)
    total_debt: Mapped[float | None] = mapped_column(Float)
    cash: Mapped[float | None] = mapped_column(Float)

    # Cash flow fields
    operating_cf: Mapped[float | None] = mapped_column(Float)
    investing_cf: Mapped[float | None] = mapped_column(Float)
    financing_cf: Mapped[float | None] = mapped_column(Float)
    free_cf: Mapped[float | None] = mapped_column(Float)
