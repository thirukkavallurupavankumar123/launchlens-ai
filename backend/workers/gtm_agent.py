from services.llm_service import get_llm
from schemas.gtm_schema import GTMOutput
from schemas.startup_state import StartupState


def gtm_worker(state: StartupState):
    llm = get_llm()

    competitors = state["competitor_analysis"].get("competitors", [])
    competitor_weaknesses = [
        f"- {c['name']}: {c.get('weakness', 'N/A')}"
        for c in competitors[:3]
    ]

    schema_hint = (
        "Return a JSON object with EXACTLY these fields:\n"
        '  "channels" (array of strings): Top 5 GTM channels, each as "Channel Name: one-line rationale specific to this startup"\n'
        '  "launch_strategy" (string): Specific 0-30 day launch plan — name exact tactics, not generic advice\n'
        '  "acquisition_strategy" (string): How to acquire the first 100 paying customers — specific steps and channels\n'
        '  "partnership_opportunities" (array of strings): 3-5 concrete partnership types with named examples where possible\n'
        '  "pricing_recommendation" (string): Specific pricing model with numbers — e.g. "Freemium: $0 basic, $19/mo Pro, $49/mo Team"\n'
        "Return valid JSON only — no markdown, no code blocks."
    )

    prompt = f"""You are a senior go-to-market strategist. Build a practical GTM plan for the startup below.

STARTUP: {state["idea"]}
INDUSTRY: {state["industry"]}
TARGET MARKET: {state["target_market"]}
STARTUP TYPE: {state["startup_type"]}
BUDGET: {state["budget"]}

MARKET: Size={state["market_analysis"].get("market_size", "N/A")} | Growth={state["market_analysis"].get("growth_rate", "N/A")} | Fit={state["market_analysis"].get("target_audience_fit", "N/A")}

COMPETITOR WEAKNESSES TO EXPLOIT:
{chr(10).join(competitor_weaknesses) if competitor_weaknesses else "- No competitor data available"}

RULES: Be specific to this startup. Budget={state["budget"]} — all tactics must fit this budget. All pricing must include real dollar amounts.

Build:
1. Top 5 channels by ROI for this budget and target market
2. 30-day launch plan to get paying users
3. Steps to acquire first 100 paying customers
4. Partnership opportunities with named examples
5. Pricing tiers with specific dollar amounts

{schema_hint}"""

    result = llm.with_structured_output(GTMOutput, method="json_mode").invoke(prompt)
    return {"gtm_strategy": result.model_dump()}
