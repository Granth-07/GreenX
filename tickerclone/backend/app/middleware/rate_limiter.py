# backend/app/middleware/rate_limiter.py
# [PLANNED] — Rate limiting middleware using Redis
# Implement sliding window counter in Redis per IP + endpoint
from starlette.middleware.base import BaseHTTPMiddleware

class RateLimiterMiddleware(BaseHTTPMiddleware):
    """[PLANNED] Rate limiter middleware — currently passes through all requests."""
    async def dispatch(self, request, call_next):
        return await call_next(request)
