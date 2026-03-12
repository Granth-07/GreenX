# app/utils/formatters.py

def format_inr(value: float | None) -> str:
    """Formats float to INR string e.g. 100000.50 -> ₹1,00,000.50"""
    if value is None:
        return "N/A"
    try:
        # A simple Indian Rupee formatter (adds commas at appropriate places)
        s, *d = str(abs(value)).split('.')
        r = []
        for i, c in enumerate(reversed(s)):
            if i == 3 or (i > 3 and (i - 1) % 2 == 0):
                r.append(',')
            r.append(c)
        int_part = ''.join(reversed(r))
        dec_part = d[0][:2].ljust(2, '0') if d else '00'
        sign = "-" if value < 0 else ""
        return f"{sign}₹{int_part}.{dec_part}"
    except Exception:
        return f"₹{value}"


def format_crore(value: float | None) -> str:
    """Formats float to Crore string e.g. 150000 -> 1.50 L Cr (simplified for now to just Cr)"""
    if value is None:
        return "N/A"
    return f"₹{value:,.2f} Cr"


def format_pct(value: float | None) -> str:
    if value is None:
        return "N/A"
    sign = "+" if value > 0 else ""
    return f"{sign}{value:,.2f}%"
