from services.llm_service import get_llm
from schemas.competitor_schema import CompetitorOutput
from schemas.startup_state import StartupState
from tools.search_tool import search
import logging

logger = logging.getLogger(__name__)


def competitor_worker(state: StartupState):
    search_results = search(
        query=f"top competitors {state['idea']} {state['industry']} startups apps 2024",
        max_results=5,
    )
    logger.info("Competitor search returned %d chars", len(str(search_results)))

    llm = get_llm()

    schema_hint = (
        "Return a JSON object with EXACTLY this field:\n"
        '  "competitors" (array of objects): List of up to 5 competitors, each with:\n'
        '    "name" (string): Exact company name as it appears in the search results\n'
        '    "competitor_type" (string): "Direct" or "Indirect"\n'
        '    "description" (string): What the company does — 1-2 sentences\n'
        '    "target_market" (string): Their primary customer segment\n'
        '    "strength" (string): Their main competitive advantage — be specific\n'
        '    "weakness" (string): Their most exploitable weakness — be specific\n'
        '    "differentiation_opportunity" (string): One concrete way our startup can win against them\n'
        "Return valid JSON only — no markdown, no code blocks."
    )

    prompt = f"""You are a competitive intelligence analyst. Identify the top competitors for the startup below using the search results provided.

STARTUP: {state["idea"]}
INDUSTRY: {state["industry"]}
TARGET MARKET: {state["target_market"]}

SEARCH RESULTS (your only source — do not use outside knowledge):
{search_results}

RULES: Only include companies named in the search results. Derive all facts from the results. Min 2, max 5 competitors. Direct=same problem+customer, Indirect=adjacent.

Identify up to 5 competitors. Extract real positioning, strengths, weaknesses from search results only. Identify one differentiation opportunity for our startup vs each.

{schema_hint}"""

    result = llm.with_structured_output(CompetitorOutput, method="json_mode").invoke(prompt)
    return {"competitor_analysis": result.model_dump()}
