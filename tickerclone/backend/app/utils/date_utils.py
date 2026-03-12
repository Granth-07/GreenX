# app/utils/date_utils.py
from datetime import datetime, date, timedelta, timezone


def today() -> date:
    return datetime.now(timezone.utc).date()


def n_days_ago(days: int) -> date:
    return today() - timedelta(days=days)


def quarter_label(d: date | None = None) -> str:
    """Returns Q1FY24 style label for current or given date via simple logic."""
    if d is None:
        d = today()
    # Indian FY: April to March. Q1=Apr-Jun, Q2=Jul-Sep, Q3=Oct-Dec, Q4=Jan-Mar
    month = d.month
    year = d.year
    if month <= 3:
        q = "Q4"
        fy = str(year)[-2:]
    elif month <= 6:
        q = "Q1"
        fy = str(year + 1)[-2:]
    elif month <= 9:
        q = "Q2"
        fy = str(year + 1)[-2:]
    else:
        q = "Q3"
        fy = str(year + 1)[-2:]
    return f"{q}FY{fy}"
