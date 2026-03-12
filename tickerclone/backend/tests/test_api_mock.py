import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_health_check(client: AsyncClient):
    response = await client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["data"]["status"] == "ok"
    assert data["data"]["db"] == "mock"

@pytest.mark.asyncio
async def test_get_stocks(client: AsyncClient):
    response = await client.get("/api/stocks")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert len(data["data"]) > 0
    assert "meta" in data
    assert "page" in data["meta"]

@pytest.mark.asyncio
async def test_get_market_indices(client: AsyncClient):
    response = await client.get("/api/market/indices")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert len(data["data"]) > 0
    assert "Nifty 50" in [idx["name"] for idx in data["data"]]
    
@pytest.mark.asyncio
async def test_search(client: AsyncClient):
    response = await client.get("/api/search?q=rel")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "stocks" in data["data"]
    assert "mutual_funds" in data["data"]
    
@pytest.mark.asyncio
async def test_404_handling(client: AsyncClient):
    response = await client.get("/api/stocks/INVALID_SYMBOL")
    assert response.status_code == 404
