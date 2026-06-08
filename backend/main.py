import logging
import os
import sys

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

from api.routes.startup import router as startup_router
from api.routes.auth import router as auth_router
from api.routes.reports import router as reports_router
from services.db_service import close_db

# ── Structured logging ───────────────────────────────────────────────────────
logging.basicConfig(
    stream=sys.stdout,
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("startup_intelligence")

# ── Rate limiter ─────────────────────────────────────────────────────────────
limiter = Limiter(key_func=get_remote_address)

# ── App ───────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="Startup Intelligence Platform",
    description="AI-powered startup analysis and intelligence platform",
    version="2.0.0",
)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ALLOWED_ORIGINS env var: comma-separated list of allowed origins.
# Defaults to * in dev; set to your Vercel URL in production.
_raw = os.getenv("ALLOWED_ORIGINS", "*")
_origins = [o.strip() for o in _raw.split(",") if o.strip()] if _raw != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(startup_router)
app.include_router(auth_router)
app.include_router(reports_router)


# ── Lifecycle ──────────────────────────────────────────────────────────────────
@app.on_event("shutdown")
async def shutdown():
    await close_db()


# ── Health ────────────────────────────────────────────────────────────────────
@app.get("/")
def health_check():
    return {"status": "running", "version": "2.0.0"}


@app.get("/health")
def health():
    return {"status": "ok"}
