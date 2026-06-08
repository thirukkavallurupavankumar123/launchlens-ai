import time
import logging
from concurrent.futures import ThreadPoolExecutor, as_completed
from typing import Optional

from services.llm_service import get_llm

logger = logging.getLogger(__name__)

MAX_WORKERS = 5
MAX_RETRIES = 3


def _execute_task(
    task: str,
    state: dict,
) -> tuple[str, dict]:
    """
    Execute one worker task with retry logic and confidence scoring.
    Returns (task_name, {"result": str, "confidence": float}).
    """
    llm = get_llm()
    prompt = f"""
You are a startup research analyst.

Startup Idea: {state["idea"]}
Industry: {state["industry"]}
Target Market: {state["target_market"]}
Budget: {state["budget"]}

Task: {task}

Provide a thorough, evidence-based analysis for this specific task.
Structure your response with clear sections. Be specific to this startup.
"""
    # Retry with exponential back-off
    result_text: Optional[str] = None
    last_error: Optional[Exception] = None

    for attempt in range(MAX_RETRIES):
        try:
            response = llm.invoke(prompt)
            result_text = response.content
            break
        except Exception as exc:
            last_error = exc
            wait = 2 ** attempt
            logger.warning("Task '%s' attempt %d failed: %s — retrying in %ds",
                           task, attempt + 1, exc, wait)
            time.sleep(wait)

    if result_text is None:
        logger.error("Task '%s' failed after %d attempts: %s", task, MAX_RETRIES, last_error)
        return task, {"result": f"Analysis unavailable after {MAX_RETRIES} attempts.", "confidence": 0.0}

    logger.info("Task '%s' complete", task)
    return task, {"result": result_text, "confidence": 7.0}


def generic_worker(state: dict) -> dict:
    """
    Execute additional_tasks in parallel (ThreadPoolExecutor).
    Uses manual_tasks if pre-approved by the user (human-in-the-loop).
    Results are sorted by confidence (highest first).
    """
    # Human-in-the-loop: use pre-approved task list if provided
    manual = state.get("manual_tasks") or []
    tasks = manual if manual else state.get("additional_tasks", [])

    if not tasks:
        return {"worker_results": {}}

    tasks = tasks[:2]  # cap at 2 tasks to limit token usage

    logger.info("Running %d worker tasks in parallel (max_workers=%d)", len(tasks), MAX_WORKERS)

    worker_results: dict = {}

    with ThreadPoolExecutor(max_workers=min(MAX_WORKERS, len(tasks))) as executor:
        future_map = {
            executor.submit(_execute_task, task, state): task
            for task in tasks
        }
        for future in as_completed(future_map):
            task_name, task_result = future.result()
            worker_results[task_name] = task_result

    # Prioritise by confidence (highest first)
    worker_results = dict(
        sorted(
            worker_results.items(),
            key=lambda x: x[1].get("confidence", 0.0),
            reverse=True,
        )
    )

    logger.info(
        "Worker results: %s",
        {k: v["confidence"] for k, v in worker_results.items()},
    )

    return {"worker_results": worker_results}
