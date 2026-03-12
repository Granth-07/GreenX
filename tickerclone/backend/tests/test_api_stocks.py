# test_api_stocks.py
import pytest

@pytest.mark.asyncio
async def test_health(client):
    response = await client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["data"]["status"] == "ok"

@pytest.mark.asyncio
async def test_list_stocks(client):
    response = await client.get("/api/stocks")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True

@pytest.mark.asyncio
async def test_get_stock(client):
    response = await client.get("/api/stocks/RELIANCE")
    assert response.status_code == 200
    assert response.json()["success"] is True
