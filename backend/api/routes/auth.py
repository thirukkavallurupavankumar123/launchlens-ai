from fastapi import APIRouter, HTTPException, status, Depends
from pymongo.errors import ServerSelectionTimeoutError, PyMongoError
from fastapi.security import OAuth2PasswordBearer

from schemas.auth_schema import (
    UserSignup,
    UserLogin,
    TokenResponse,
    UserResponse,
)
from services.db_service import get_users_collection
from config.settings import JWT_SECRET, JWT_ALGORITHM, JWT_EXPIRY_HOURS

from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from bson import ObjectId
from typing import Optional

router = APIRouter(prefix="/auth", tags=["Authentication"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# auto_error=False so that routes which accept optional auth don't blow up
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login", auto_error=False)


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def create_access_token(user_id: str, email: str) -> str:
    expire = datetime.utcnow() + timedelta(hours=JWT_EXPIRY_HOURS)
    payload = {"sub": user_id, "email": email, "exp": expire}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_user(
    token: Optional[str] = Depends(oauth2_scheme),
) -> Optional[dict]:
    """Returns the user dict if a valid token is provided, else None."""
    if not token:
        return None
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id: str = payload.get("sub")
        if not user_id:
            return None
        collection = get_users_collection()
        user = await collection.find_one({"_id": ObjectId(user_id)})
        return user
    except (JWTError, Exception):
        return None


async def require_user(token: Optional[str] = Depends(oauth2_scheme)) -> dict:
    """Raises 401 if not authenticated."""
    user = await get_current_user(token)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


# ── Endpoints ────────────────────────────────────────────────────────────────

def _db_unavailable() -> HTTPException:
    return HTTPException(
        status_code=503,
        detail="Database unavailable. If using MongoDB Atlas free tier, resume your cluster and whitelist your IP in Network Access.",
    )


@router.post("/signup", response_model=TokenResponse, status_code=201)
async def signup(data: UserSignup):
    try:
        collection = get_users_collection()
        existing = await collection.find_one({"email": data.email})
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered")

        doc = {
            "email": data.email,
            "username": data.username,
            "hashed_password": hash_password(data.password),
            "created_at": datetime.utcnow(),
        }
        result = await collection.insert_one(doc)
        uid = str(result.inserted_id)
        token = create_access_token(uid, data.email)

        return TokenResponse(
            access_token=token,
            user=UserResponse(id=uid, email=data.email, username=data.username),
        )
    except HTTPException:
        raise
    except (ServerSelectionTimeoutError, PyMongoError):
        raise _db_unavailable()


@router.post("/login", response_model=TokenResponse)
async def login(data: UserLogin):
    try:
        collection = get_users_collection()
        user = await collection.find_one({"email": data.email})
        if not user or not verify_password(data.password, user["hashed_password"]):
            raise HTTPException(status_code=401, detail="Invalid email or password")

        uid = str(user["_id"])
        token = create_access_token(uid, user["email"])

        return TokenResponse(
            access_token=token,
            user=UserResponse(id=uid, email=user["email"], username=user["username"]),
        )
    except HTTPException:
        raise
    except (ServerSelectionTimeoutError, PyMongoError):
        raise _db_unavailable()


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(require_user)):
    return UserResponse(
        id=str(current_user["_id"]),
        email=current_user["email"],
        username=current_user["username"],
    )
