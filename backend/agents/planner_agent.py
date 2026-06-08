from services.llm_service import get_llm
from schemas.planner_schema import PlannerOutput
from schemas.startup_state import StartupState


def planner_agent(state: StartupState) -> StartupState:
    """
    Analyze startup idea and generate
    startup category + required tasks.
    """

    llm = get_llm()

    prompt = f"""
    You are an expert startup consultant.

    Analyze the startup idea below.

    Startup Idea:
    {state["idea"]}

    Industry:
    {state["industry"]}

    Target Market:
    {state["target_market"]}

    Budget:
    {state["budget"]}

    Tasks:

    1. Identify startup category.
    Examples:
       - EdTech
       - FinTech
       - HealthTech
       - SaaS
       - AI
       - E-commerce
       - LegalTech

    2. Additional analyses that may help.

    Do NOT include:

    - market_analysis
    - competitor_analysis
    - gtm_strategy

    These are always executed automatically.

    Return only additional analyses.

    Return structured output.
    """

    schema_hint = (
        "Return a JSON object with exactly these fields:\n"
        "  \"startup_type\": string — the startup category (e.g. EdTech, FinTech, SaaS)\n"
        "  \"additional_tasks\": array of strings — extra analysis tasks beyond the defaults\n"
        "Return valid JSON only."
    )
    result = llm.with_structured_output(PlannerOutput, method="json_mode").invoke(
        prompt.strip() + "\n\n" + schema_hint
    )

    return {
    "startup_type": result.startup_type,

    "additional_tasks": result.additional_tasks
    }