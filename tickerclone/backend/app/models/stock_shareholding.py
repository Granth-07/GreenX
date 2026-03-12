# app/models/stock_shareholding.py
import uuid
from sqlalchemy import String, Float, ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class StockShareholding(Base):
    __tablename__ = "stock_shareholdings"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    stock_id: Mapped[str] = mapped_column(String(36), ForeignKey("stocks.id"), nullable=False, index=True)
    symbol: Mapped[str] = mapped_column(String(30), nullable=False, index=True)
    quarter: Mapped[str] = mapped_column(String(10), nullable=False)  # e.g. Q3FY24
    year: Mapped[int] = mapped_column(Integer, nullable=False)

    promoter: Mapped[float | None] = mapped_column(Float)   # %
    fii: Mapped[float | None] = mapped_column(Float)        # %
    dii: Mapped[float | None] = mapped_column(Float)        # %
    public: Mapped[float | None] = mapped_column(Float)     # %
    others: Mapped[float | None] = mapped_column(Float)     # %
