# app/api/middleware/auth_middleware.py
from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from app.services.auth_service import decode_token

# Endpoints that require authentication
PROTECTED_PATHS = [
    "/api/portfolio",
    "/api/watchlist",
    "/api/screener/saved"
]

class AuthMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        
        path = request.url.path
        
        # Check if path needs protection
        needs_auth = False
        for p in PROTECTED_PATHS:
            if path.startswith(p):
                needs_auth = True
                break
                
        if needs_auth:
            auth_header = request.headers.get("Authorization")
            if not auth_header or not auth_header.startswith("Bearer "):
                return JSONResponse(
                    status_code=401,
                    content={"success": False, "error": "Missing or invalid Authorization header"}
                )
                
            token = auth_header.split(" ")[1]
            payload = decode_token(token)
            
            if not payload or payload.get("type") != "access":
                return JSONResponse(
                    status_code=401,
                    content={"success": False, "error": "Invalid or expired token"}
                )
                
            # Attach user to request state
            request.state.user_id = payload.get("sub")
            
        response = await call_next(request)
        return response
