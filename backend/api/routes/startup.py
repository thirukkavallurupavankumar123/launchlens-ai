import asyncio
import logging
from datetime import datetime
from typing import Optional, List

from fastapi import APIRouter, Depends

from schemas.request_schema import StartupRequest
from graphs.startup_graph import graph
from agents.planner_agent import planner_agent
from api.routes.auth import get_current_user
from services.db_service import get_reports_collection

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/startup", tags=["Startup Analysis"])


def _build_initial_state(request: StartupRequest, approved_tasks: Optional[List[str]] = None):
    return {
        "idea": request.idea,
        "industry": request.industry,
        "target_market": request.target_market,
        "budget": request.budget,
        "startup_type": "",
        "additional_tasks": [],
        "market_analysis": {},
        "competitor_analysis": {},
        "gtm_strategy": {},
        "worker_results": {},
        "manual_tasks": approved_tasks or [],
        "report": {},
    }


@router.post("/plan")
async def plan_startup(request: StartupRequest):
    """
    Human-in-the-loop step 1: run only the planner and return the
    identified startup_type + additional_tasks so the user can
    approve or adjust them before full analysis.
    """
    initial_state = _build_initial_state(request)
    result = await asyncio.to_thread(planner_agent, initial_state)
    return {
        "startup_type": result["startup_type"],
        "additional_tasks": result["additional_tasks"],
    }


@router.post("/analyze")
async def analyze_startup(
    request: StartupRequest,
    current_user: Optional[dict] = Depends(get_current_user),
):
    """
    Full analysis pipeline. If the user is authenticated the report is
    persisted to MongoDB and the report_id is returned.
    Pass approved_tasks (from /plan) to use pre-approved worker tasks.
    """
    initial_state = _build_initial_state(request, request.approved_tasks)

    logger.info("Starting analysis for idea='%s' user=%s", request.idea,
                str(current_user["_id"]) if current_user else "anonymous")

    try:
        result = await asyncio.to_thread(graph.invoke, initial_state)
    except Exception as exc:
        msg = str(exc)
        if "429" in msg or "rate_limit" in msg.lower() or "Rate limit" in msg:
            from fastapi import HTTPException
            raise HTTPException(
                status_code=429,
                detail="Groq API rate limit reached. The free tier allows 100 000 tokens/day. "
                       "Please wait a few minutes and try again, or upgrade your Groq plan.",
            )
        raise

    report_id: Optional[str] = None
    if current_user:
        collection = get_reports_collection()
        doc = {
            "user_id": str(current_user["_id"]),
            "idea": request.idea,
            "industry": request.industry,
            "target_market": request.target_market,
            "budget": request.budget,
            "startup_type": result["startup_type"],
            "report": result["report"],
            "market_analysis": result["market_analysis"],
            "competitor_analysis": result["competitor_analysis"],
            "gtm_strategy": result["gtm_strategy"],
            "created_at": datetime.utcnow(),
        }
        inserted = await collection.insert_one(doc)
        report_id = str(inserted.inserted_id)
        logger.info("Report saved id=%s", report_id)

    return {
        "success": True,
        "report_id": report_id,
        "startup_type": result["startup_type"],
        "report": result["report"],
        "market_analysis": result["market_analysis"],
        "competitor_analysis": result["competitor_analysis"],
        "gtm_strategy": result["gtm_strategy"],
    }
