# app/models/mf_holding.py
import uuid
from sqlalchemy import String, Float, ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class MFHolding(Base):
    __tablename__ = "mf_holdings"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    fund_id: Mapped[str] = mapped_column(String(36), ForeignKey("mutual_funds.id"), nullable=False, index=True)
    scheme_code: Mapped[str] = mapped_column(String(20), nullable=False, index=True)
    rank: Mapped[int] = mapped_column(Integer, nullable=False)          # 1 = top holding
    stock_symbol: Mapped[str] = mapped_column(String(30), nullable=False)
    stock_name: Mapped[str] = mapped_column(String(200), nullable=False)
    weight_pct: Mapped[float] = mapped_column(Float, nullable=False)    # % of portfolio
    value_cr: Mapped[float | None] = mapped_column(Float)              # value in Crores
    sector: Mapped[str | None] = mapped_column(String(100))
