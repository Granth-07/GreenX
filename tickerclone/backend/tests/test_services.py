import pytest
from app.services.auth_service import hash_password, verify_password, create_access_token, decode_token
from app.services.portfolio_scorer import calculate_portfolio_score
from app.services.screener_engine import run_screener

def test_password_hashing():
    pwd = "securepassword123"
    hashed = hash_password(pwd)
    assert pwd != hashed
    assert verify_password(pwd, hashed) is True
    assert verify_password("wrongpassword", hashed) is False

def test_jwt_tokens():
    token = create_access_token("user123", "test@example.com")
    payload = decode_token(token)
    assert payload is not None
    assert payload["sub"] == "user123"
    assert payload["email"] == "test@example.com"
    assert payload["type"] == "access"

def test_portfolio_scorer():
    holdings = [
        {"symbol": "TCS", "weight_pct": 50, "_stock_obj": {"pe": 30, "roce": 40}},
        {"symbol": "INFY", "weight_pct": 50, "_stock_obj": {"pe": 25, "roce": 35}}
    ]
    summary = {"total_invested": 10000}
    score = calculate_portfolio_score(holdings, summary)
    
    # Should get penalized for >25% weight in single stock
    assert score["total"] > 0
    assert score["max"] == 100
    assert score["grade"] in ["A", "B", "C", "D"]

def test_screener_engine():
    # Needs mock STOCKS data to be importable
    filters = [{"field": "market_cap", "op": "gte", "value": 100000}]
    results, meta = run_screener(filters, sort_by="market_cap", sort_dir="desc", page=1, per_page=10)
    
    assert "total" in meta
    # All returned should have > 100000
    for r in results:
        assert r["market_cap"] >= 100000
    
    # Check sorting
    if len(results) > 1:
        assert results[0]["market_cap"] >= results[1]["market_cap"]
