from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List

from services.db_service import get_reports_collection
from api.routes.auth import require_user
from bson import ObjectId

router = APIRouter(prefix="/reports", tags=["Reports"])


def _serialize(doc: dict) -> dict:
    doc["id"] = str(doc.pop("_id"))
    doc["user_id"] = str(doc.get("user_id", ""))
    if "created_at" in doc:
        doc["created_at"] = doc["created_at"].isoformat()
    return doc


@router.get("/")
async def list_reports(current_user: dict = Depends(require_user)):
    collection = get_reports_collection()
    uid = str(current_user["_id"])
    cursor = collection.find({"user_id": uid}).sort("created_at", -1).limit(50)
    reports = []
    async for doc in cursor:
        reports.append({
            "id": str(doc["_id"]),
            "idea": doc.get("idea", ""),
            "industry": doc.get("industry", ""),
            "target_market": doc.get("target_market", ""),
            "budget": doc.get("budget", ""),
            "startup_type": doc.get("startup_type", ""),
            "overall_score": doc.get("report", {}).get("overall_score"),
            "verdict": doc.get("report", {}).get("verdict", ""),
            "created_at": doc.get("created_at").isoformat() if doc.get("created_at") else None,
        })
    return {"reports": reports}


@router.get("/{report_id}")
async def get_report(report_id: str, current_user: dict = Depends(require_user)):
    collection = get_reports_collection()
    try:
        doc = await collection.find_one(
            {"_id": ObjectId(report_id), "user_id": str(current_user["_id"])}
        )
    except Exception:
        raise HTTPException(status_code=404, detail="Report not found")
    if not doc:
        raise HTTPException(status_code=404, detail="Report not found")
    return _serialize(doc)


@router.delete("/{report_id}", status_code=204)
async def delete_report(report_id: str, current_user: dict = Depends(require_user)):
    collection = get_reports_collection()
    try:
        result = await collection.delete_one(
            {"_id": ObjectId(report_id), "user_id": str(current_user["_id"])}
        )
    except Exception:
        raise HTTPException(status_code=404, detail="Report not found")
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Report not found")


class CompareRequest(BaseModel):
    report_ids: List[str]


@router.post("/compare")
async def compare_reports(
    body: CompareRequest,
    current_user: dict = Depends(require_user),
):
    if len(body.report_ids) != 2:
        raise HTTPException(status_code=400, detail="Exactly 2 report IDs required")

    collection = get_reports_collection()
    uid = str(current_user["_id"])
    reports = []
    for rid in body.report_ids:
        try:
            doc = await collection.find_one({"_id": ObjectId(rid), "user_id": uid})
        except Exception:
            raise HTTPException(status_code=404, detail=f"Report {rid} not found")
        if not doc:
            raise HTTPException(status_code=404, detail=f"Report {rid} not found")
        reports.append(_serialize(doc))

    a, b = reports[0], reports[1]
    score_a = a.get("report", {}).get("overall_score", 0)
    score_b = b.get("report", {}).get("overall_score", 0)

    return {
        "report_a": a,
        "report_b": b,
        "comparison": {
            "score_a": score_a,
            "score_b": score_b,
            "score_diff": round(score_a - score_b, 1),
            "winner": a["idea"] if score_a >= score_b else b["idea"],
            "market_a": a.get("market_analysis", {}).get("market_size"),
            "market_b": b.get("market_analysis", {}).get("market_size"),
            "investor_readiness_a": a.get("report", {}).get("investor_readiness", {}).get("overall_score"),
            "investor_readiness_b": b.get("report", {}).get("investor_readiness", {}).get("overall_score"),
        },
    }
