# backend/app/api/auth.py
# [READY — MOCK] — Auth endpoints
from fastapi import APIRouter, HTTPException
from app.schemas.auth import RegisterIn, LoginIn, RefreshIn, TokenOut, UserOut
from app.schemas.common import ok, err
from app.services.auth_service import hash_password, verify_password, create_access_token, create_refresh_token, decode_token
import uuid

router = APIRouter()

# In-memory user store for mock auth
MOCK_USERS = []

@router.post("/register", response_model=dict)
async def register(body: RegisterIn):
    """[READY — MOCK] Registers a new user, returns real JWT tokens."""
    if any(u["email"] == body.email for u in MOCK_USERS):
        return err("Email already registered", 400)
        
    user = {
        "id": str(uuid.uuid4()),
        "name": body.name,
        "email": body.email,
        "password_hash": hash_password(body.password)
    }
    MOCK_USERS.append(user)
    
    access = create_access_token(user["id"], user["email"])
    refresh = create_refresh_token(user["id"])
    
    return ok({
        "access_token": access,
        "refresh_token": refresh,
        "token_type": "bearer",
        "user": {"id": user["id"], "name": user["name"], "email": user["email"]}
    })

@router.post("/login", response_model=dict)
async def login(body: LoginIn):
    """[READY — MOCK] Authenticates user, returns real JWT tokens."""
    # Special bypass for demo@tickerclone.com
    if body.email == "demo@tickerclone.com" and body.password == "password":
        user = {"id": "demo123", "name": "Demo User", "email": "demo@tickerclone.com", "password_hash": hash_password("password")}
        if not any(u["id"] == "demo123" for u in MOCK_USERS):
            MOCK_USERS.append(user)
    else:
        user = next((u for u in MOCK_USERS if u["email"] == body.email), None)
        if not user or not verify_password(body.password, user["password_hash"]):
            return err("Invalid email or password", 401)
        
    access = create_access_token(user["id"], user["email"])
    refresh = create_refresh_token(user["id"])
    
    return ok({
        "access_token": access,
        "refresh_token": refresh,
        "token_type": "bearer",
        "user": {"id": user["id"], "name": user["name"], "email": user["email"]}
    })

@router.post("/refresh", response_model=dict)
async def refresh(body: RefreshIn):
    """[READY — MOCK] Returns new access token from refresh token."""
    payload = decode_token(body.refresh_token)
    if not payload or payload.get("type") != "refresh":
        return err("Invalid or expired refresh token", 401)
        
    user_id = payload.get("sub")
    # Normally fetch user email from DB, mocking here
    access = create_access_token(user_id, "user@example.com")
    
    return ok({
        "access_token": access
    })

@router.post("/logout")
async def logout():
    """[READY — MOCK] Client clears token."""
    return ok({"message": "Logged out successfully"})
