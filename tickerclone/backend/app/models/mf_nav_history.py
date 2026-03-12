# app/models/mf_nav_history.py
import uuid
from datetime import date
from sqlalchemy import String, Float, Date, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class MFNavHistory(Base):
    __tablename__ = "mf_nav_history"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    fund_id: Mapped[str] = mapped_column(String(36), ForeignKey("mutual_funds.id"), nullable=False, index=True)
    scheme_code: Mapped[str] = mapped_column(String(20), nullable=False, index=True)
    date: Mapped[date] = mapped_column(Date, nullable=False, index=True)
    nav: Mapped[float] = mapped_column(Float, nullable=False)
