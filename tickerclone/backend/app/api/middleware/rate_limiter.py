# app/api/middleware/rate_limiter.py
from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
import time

# Simple in-memory rate limiter per IP for mock phase
# In production, this would use Redis
IP_TRACKS = {}

RATE_LIMIT = 100 # requests
TIME_WINDOW = 60 # seconds

class RateLimitMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        
        client_ip = request.client.host if request.client else "unknown"
        now = time.time()
        
        # Clean up old entries
        if client_ip in IP_TRACKS:
            IP_TRACKS[client_ip] = [t for t in IP_TRACKS[client_ip] if now - t < TIME_WINDOW]
        else:
            IP_TRACKS[client_ip] = []
            
        if len(IP_TRACKS[client_ip]) >= RATE_LIMIT:
            from fastapi.responses import JSONResponse
            return JSONResponse(
                status_code=429,
                content={"success": False, "error": "Too Many Requests"}
            )
            
        IP_TRACKS[client_ip].append(now)
            
        response = await call_next(request)
        return response
