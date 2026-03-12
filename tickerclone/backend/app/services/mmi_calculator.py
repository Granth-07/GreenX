# app/services/mmi_calculator.py
from datetime import datetime, timezone, timedelta
import random


def get_mmi_data() -> dict:
    """
    Returns the current Market Mood Index score, zone, and a 30-day history.
    For the mock implementation, returns a fixed score of 38 (Fear).
    """
    score = 38
    zone = "Fear"
    desc = "Investors are cautious. This can be a good time to buy fundamentally strong companies at a discount."
    
    # Generate 30 days of mock history
    history = []
    base_date = datetime.now(timezone.utc).date()
    
    current_val = score
    for i in range(30, -1, -1):
        d = base_date - timedelta(days=i)
        # Random walk for older prices, ensuring it ends exactly at current_val
        if i == 0:
            val = current_val
        else:
            val = current_val + random.uniform(-5, 5)
            val = max(0, min(100, val))
            current_val = val
            
        history.append({
            "date": d.isoformat(),
            "score": round(val, 2)
        })
        
    return {
        "score": score,
        "zone": zone,
        "description": desc,
        "history": history
    }
