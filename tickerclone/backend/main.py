# backend/main.py
# TickerClone FastAPI Application

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.api import health, auth, stocks, screener, mutual_funds, portfolio, watchlist, market, search
from app.middleware.request_logger import RequestLoggerMiddleware
from app.api.middleware.auth_middleware import AuthMiddleware
from app.api.middleware.rate_limiter import RateLimitMiddleware

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("tickerclone")

app = FastAPI(
    title="TickerClone API",
    description="Backend API for TickerClone",
    version="0.1.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Update for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Protected Routes Auth Middleware
app.add_middleware(AuthMiddleware)

# Rate Limiter
app.add_middleware(RateLimitMiddleware)

# Basic Request Logging Middleware
@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    logger.info(f"{request.method} {request.url.path} - {response.status_code} - {process_time:.4f}s")
    return response

# Register Routers
app.include_router(health.router, prefix="/api")
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(market.router, prefix="/api/market", tags=["Market"])
app.include_router(stocks.router, prefix="/api/stocks", tags=["Stocks"])
app.include_router(screener.router, prefix="/api/screener", tags=["Screener"])
app.include_router(mutual_funds.router, prefix="/api/mf", tags=["Mutual Funds"])
app.include_router(portfolio.router, prefix="/api/portfolio", tags=["Portfolio"])
app.include_router(watchlist.router, prefix="/api/watchlist", tags=["Watchlist"])
app.include_router(search.router, prefix="/api", tags=["Search"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
```
