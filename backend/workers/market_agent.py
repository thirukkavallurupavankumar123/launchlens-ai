from services.llm_service import get_llm
from schemas.market_schema import MarketOutput
from schemas.startup_state import StartupState
from tools.search_tool import search


def market_worker(state: StartupState):
    llm = get_llm()

    # Light search grounding — 2 results, 150 chars each ≈ 75 extra tokens
    raw = search(
        query=f"{state['industry']} market size TAM revenue 2024 statistics",
        max_results=2,
    )
    market_snippets = "\n".join(
        f"- {r['title']}: {r['content'][:150]}" for r in raw
    ) if raw else "No search data"

    schema_hint = (
        "Return a JSON object with EXACTLY these fields (no nested objects — all strings except opportunity_score):\n"
        '  "market_size" (string): Dollar estimate of the total addressable market, e.g. "$2.3B global mental health app market"\n'
        '  "growth_rate" (string): Annual growth rate with driver, e.g. "18% CAGR driven by rising workplace burnout"\n'
        '  "opportunity_score" (number 0-10): Float score based on size + growth + timing\n'
        '  "target_audience_fit" (string): Must start with "Weak", "Moderate", or "Strong" followed by a one-sentence rationale\n'
        '  "summary" (string): 2-3 sentences summarising market opportunity, grounded only in the data above\n'
        "Return valid JSON only — no markdown, no code blocks."
    )

    prompt = f"""You are a senior market research analyst. Analyze the market for the startup below.

STARTUP IDEA: {state["idea"]}
INDUSTRY: {state["industry"]}
TARGET MARKET: {state["target_market"]}
STARTUP TYPE: {state["startup_type"]}

MARKET RESEARCH DATA (use as grounding — cite figures from here where available):
{market_snippets}

RULES: Base figures on the search data above. Flag uncertain values with "estimated". No invented statistics. opportunity_score must be a float 0.0-10.0.

Analyze:
1. Realistic TAM in dollars for {state["industry"]}
2. Annual growth rate and key driver
3. Audience fit: Weak/Moderate/Strong for {state["target_market"]}
4. Opportunity score 0-10 based on size, growth, competition, timing
5. 2-3 sentence market outlook

{schema_hint}"""

    result = llm.with_structured_output(MarketOutput, method="json_mode").invoke(prompt)
    return {"market_analysis": result.model_dump()}
