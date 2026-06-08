from typing import TypedDict, Dict, Any, List, Optional


class StartupState(TypedDict):

    # User Input
    idea: str
    industry: str
    target_market: str
    budget: str

    # Planner Output
    startup_type: str
    additional_tasks: List[str]

    # Human-in-the-loop: pre-approved tasks override planner tasks in generic_worker
    manual_tasks: Optional[List[str]]

    # Core Worker Outputs
    market_analysis: Dict[str, Any]
    competitor_analysis: Dict[str, Any]
    gtm_strategy: Dict[str, Any]

    # Generic Worker Outputs (each value: {"result": str, "confidence": float})
    worker_results: Dict[str, Any]

    # Final Report
    report: Dict[str, Any]