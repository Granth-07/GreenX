# app/services/sip_calculator.py


def calculate_sip(monthly_investment: float, expected_return_pa: float, time_period_years: int) -> dict:
    """Calculates Future Value of a SIP using standard formula: P × ({[1 + i]n – 1} / i) × (1 + i)"""
    i = (expected_return_pa / 100) / 12  # monthly rate
    n = time_period_years * 12           # number of months
    
    invested = monthly_investment * n
    
    if expected_return_pa <= 0:
        return {"invested": invested, "est_returns": 0, "total_value": invested}
        
    fv = monthly_investment * (((1 + i)**n - 1) / i) * (1 + i)
    est_returns = fv - invested
    
    return {
        "invested": round(invested, 2),
        "est_returns": round(est_returns, 2),
        "total_value": round(fv, 2)
    }


def calculate_lumpsum(amount: float, expected_return_pa: float, time_period_years: int) -> dict:
    """Calculates Future Value of a one-time investment: P (1 + r/n)^(nt)"""
    r = expected_return_pa / 100
    t = time_period_years
    
    fv = amount * (1 + r)**t
    est_returns = fv - amount
    
    return {
        "invested": round(amount, 2),
        "est_returns": round(est_returns, 2),
        "total_value": round(fv, 2)
    }
