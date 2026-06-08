from services.llm_service import get_llm, get_fast_llm
from schemas.report_schema import (
    SectionSummary, SectionSWOT, SectionActions, SectionVerdict,
    ExecutiveSummaryExpandedSchema, StartupOverviewExpandedSchema,
    MarketOpportunitiesSchema, CompetitorComparisonSchema, GTMBreakdownSchema,
    RisksDetailedSchema, FinancialConsiderationsSchema, TechnicalConsiderationsSchema,
    FinalRecommendationsSchema, InvestorReadinessSchema,
)
from schemas.startup_state import StartupState


def _s(llm, schema, prompt: str):
    """Invoke with Groq json_mode + compact schema hint."""
    lines = ["JSON fields (all strings must be plain text, not nested objects):"]
    for name, field in schema.model_fields.items():
        ann = field.annotation
        origin = getattr(ann, "__origin__", None)
        t = "list[str]" if origin is list else ("float" if ann is float or ann is int else "str")
        lines.append(f'  "{name}" ({t}): {field.description or name}')
    hint = "\n".join(lines)
    full = prompt.strip() + f"\n\n{hint}\n\nReturn valid JSON only."
    return llm.with_structured_output(schema, method="json_mode").invoke(full)


def _fmt_competitors(competitor: dict) -> str:
    """Compact single-line-per-competitor summary to save tokens."""
    rows = [
        f"- {c['name']} ({c.get('competitor_type','?')}): strength={c.get('strength','')[:80]} | weak={c.get('weakness','')[:80]}"
        for c in competitor.get("competitors", [])
    ]
    return "\n".join(rows) or "None identified"


def _bullets(items, n: int = 3) -> str:
    return "\n".join(f"- {x}" for x in items[:n])


# Single short constraint appended to analysis prompts (14 × this = big savings)
_C = "\nRULE: Only use facts from the context above. No invented data. Be specific to THIS startup.\n"


def report_agent(state: StartupState):
    llm  = get_llm()       # 70b — used for calls 1-4 (analysis/scoring)
    fllm = get_fast_llm()  # 8b  — used for calls 5-14 (content expansion, 500k/day quota)

    idea          = state["idea"]
    industry      = state["industry"]
    target_market = state["target_market"]
    budget        = state["budget"]
    startup_type  = state["startup_type"]
    market        = state["market_analysis"]
    competitor    = state["competitor_analysis"]
    gtm           = state["gtm_strategy"]

    competitors_named = [c["name"] for c in competitor.get("competitors", [])]
    comp_summary      = _fmt_competitors(competitor)

    # ── Call 1 — Executive Summary + Overview + Key Findings ─────────────────
    section1 = _s(llm, SectionSummary, f"""You are a senior startup consultant writing a VC-grade investment report.

STARTUP: {idea}
INDUSTRY: {industry} | TYPE: {startup_type} | BUDGET: {budget}
TARGET MARKET: {target_market}
MARKET: {market.get("market_size")} | {market.get("growth_rate")} | Score: {market.get("opportunity_score")}/10 | Fit: {market.get("target_audience_fit")}
COMPETITORS: {", ".join(competitors_named) if competitors_named else "None identified"}
GTM CHANNELS: {gtm.get("channels")} | PRICING: {gtm.get("pricing_recommendation")}
{_C}
Generate:
1. executive_summary (200-300 words): VC-grade overview — problem, market size, competitive advantage, GTM, why now. Cite the actual market size and growth rate.
2. startup_overview (3-4 sentences): Problem, solution, target customer, core value proposition.
3. key_findings (5-7 items): Data-grounded insights from market + competitor + GTM analysis. Each must cite a specific figure from above.""")

    # ── Call 2 — SWOT ─────────────────────────────────────────────────────────
    section2 = _s(llm, SectionSWOT, f"""You are a senior startup analyst performing a SWOT analysis.

STARTUP: {idea} | TYPE: {startup_type} | INDUSTRY: {industry} | BUDGET: {budget}
MARKET: {market.get("market_size")} | {market.get("growth_rate")} | Score: {market.get("opportunity_score")}/10
COMPETITORS:
{comp_summary}
GTM PRICING: {gtm.get("pricing_recommendation")}
{_C}
Generate 4-6 items per quadrant:
- Strengths: internal advantages given this idea and budget
- Weaknesses: real constraints — budget, unproven tech, regulatory hurdles in {industry}
- Opportunities: from market signals above (growth rate, gaps competitors miss)
- Threats: name the actual competitors above; cite regulatory or macro risks in {industry}
Every item must name the startup or a named competitor — no generic items.""")

    # ── Call 3 — Recommendations + Risks + Next Steps ─────────────────────────
    section3 = _s(llm, SectionActions, f"""You are a startup advisor giving concrete guidance.

STARTUP: {idea} | INDUSTRY: {industry} | BUDGET: {budget}
SWOT:
  Strengths:     {_bullets(section2.strengths)}
  Weaknesses:    {_bullets(section2.weaknesses)}
  Opportunities: {_bullets(section2.opportunities)}
  Threats:       {_bullets(section2.threats)}
GTM: Acquisition={gtm.get("acquisition_strategy")} | Pricing={gtm.get("pricing_recommendation")}
{_C}
Generate:
1. recommendations (5-7): Budget-aware actions referencing specific SWOT items above.
2. risks (5-7): Business/market/execution risks with impact. Reference named competitors or market data.
3. next_steps (5-7): Concrete actions in the next 90 days — name specific tools, channels, or milestones.""")

    # ── Call 4 — Score + Verdict ───────────────────────────────────────────────
    section4 = _s(llm, SectionVerdict, f"""You are a startup investor making a calibrated scoring decision.

STARTUP: {idea} | TYPE: {startup_type} | INDUSTRY: {industry} | BUDGET: {budget}
MARKET: {market.get("market_size")}, {market.get("growth_rate")}, {market.get("opportunity_score")}/10
COMPETITORS: {", ".join(competitors_named)}
KEY FINDINGS: {section1.key_findings}
TOP STRENGTHS: {_bullets(section2.strengths)}
TOP WEAKNESSES: {_bullets(section2.weaknesses)}
TOP RISKS: {_bullets(section3.risks)}
GTM PRICING: {gtm.get("pricing_recommendation")}
{_C}
Scoring rubric: 0-3=do not pursue, 4-5=major pivots needed, 6-7=viable with work, 8-9=strong, 10=exceptional.
Penalise: vague differentiation, opportunity score below 6, budget insufficient, no clear moat.

overall_score: float 0.0-10.0 consistent with signals above.
verdict (100-150 words): Honest recommendation. Name specific competitors. Cite the market size. Tell the founder exactly what must go right.""")

    # ── Calls 5-14 use 8b model (500k/day quota) for content expansion ────────

    # ── Call 5 — Executive Summary Expanded ──────────────────────────────────
    p3_exec = _s(fllm, ExecutiveSummaryExpandedSchema, f"""Write the executive brief for a VC-ready startup intelligence report.

STARTUP: {idea} | TYPE: {startup_type} | INDUSTRY: {industry} | BUDGET: {budget}
MARKET: {market.get("market_size")} | GROWTH: {market.get("growth_rate")} | SCORE: {market.get("opportunity_score")}/10
COMPETITORS: {", ".join(competitors_named)}
OVERALL SCORE: {section4.overall_score}/10
{_C}
Write 6 sub-sections (2-3 sentences each), grounded in the data above:
1. problem_statement: Pain {target_market} experiences — cost and why current solutions fail.
2. solution_overview: How this startup solves it — the mechanism, not just buzzwords.
3. market_opportunity: Reference {market.get("market_size")} and {market.get("growth_rate")}.
4. business_model_summary: How money flows — revenue streams from the pricing above.
5. competitive_edge: What differentiates vs {", ".join(competitors_named[:2]) if competitors_named else "existing solutions"}.
6. investment_thesis: Why this moment represents a fundable opportunity.""")

    # ── Call 6 — Startup Overview Expanded ────────────────────────────────────
    p3_overview = _s(fllm, StartupOverviewExpandedSchema, f"""Write the startup profile section of an intelligence report.

STARTUP: {idea} | TYPE: {startup_type} | INDUSTRY: {industry}
TARGET MARKET: {target_market} | BUDGET: {budget}
PRICING: {gtm.get("pricing_recommendation")}
{_C}
All fields must be plain text strings. Write:
1. problem_in_depth (3-4 sentences): Root cause, who suffers, frequency, economic cost.
2. solution_detail (3-4 sentences): How the product works mechanically — specific features.
3. core_product_features (5-7 items): Concrete features, each naming a user benefit.
4. business_model: Revenue model as plain text — pricing tiers from above, delivery channel, margin logic.
5. target_customer_profile: Specific ICP — demographics, role, daily pain, trigger event, what they pay today.
6. unique_value_proposition: One punchy sentence naming the key differentiator and target customer.""")

    # ── Call 7 — Market Opportunities ─────────────────────────────────────────
    p3_market = _s(fllm, MarketOpportunitiesSchema, f"""Write the market opportunity section for a startup intelligence report.

STARTUP: {idea} | INDUSTRY: {industry} | TARGET: {target_market}
MARKET DATA (source of truth):
  Size: {market.get("market_size")} | Growth: {market.get("growth_rate")} | Score: {market.get("opportunity_score")}/10
  Fit: {market.get("target_audience_fit")} | Summary: {market.get("summary")}
{_C}
Write:
1. tam_estimate: Derive TAM from {market.get("market_size")} with calculation logic.
2. sam_estimate: Portion accessible to a {startup_type} targeting {target_market} — smaller than TAM.
3. som_estimate: Realistic 3-year capture given {budget} budget — smaller than SAM.
4. key_growth_drivers (4-6): Specific trends driving {market.get("growth_rate")} growth.
5. target_customer_segments (3-5): Distinct subsegments with different needs and willingness to pay.
6. market_timing_assessment: Why {market.get("growth_rate")} growth makes NOW the right entry.
7. untapped_opportunities (3-5): Gaps competitors are leaving open.""")

    # ── Call 8 — Competitor Comparison ────────────────────────────────────────
    p3_competitor = _s(fllm, CompetitorComparisonSchema, f"""Write the competitive positioning section.

STARTUP: {idea} | INDUSTRY: {industry}
COMPETITORS:
{comp_summary}
GTM PRICING: {gtm.get("pricing_recommendation")}
OUR STRENGTHS: {_bullets(section2.strengths)}
{_C}
Write referencing the actual competitors above:
1. competitive_positioning: Where this startup sits vs {", ".join(competitors_named)} — premium vs accessible, niche vs broad.
2. differentiation_strategy: Specific approach to outmanoeuvre top 2 named competitors.
3. competitive_moat: What makes position defensible — network effects, data, switching costs, brand.
4. market_gaps (4-5): Unmet needs none of {", ".join(competitors_named[:3]) if competitors_named else "the competitors"} serve today.
5. competitive_threats (3-5): Realistic moves named competitors could make to neutralise this startup.
6. recommended_positioning: "For [customer] who [need], [startup] is the [category] that [differentiator], unlike [competitor] which [weakness]".""")

    # ── Call 9 — GTM Breakdown ─────────────────────────────────────────────────
    gtm_channels_text = "\n".join(f"  {i+1}. {ch}" for i, ch in enumerate(gtm.get("channels", [])))
    p3_gtm = _s(fllm, GTMBreakdownSchema, f"""Write the GTM execution roadmap section.

STARTUP: {idea} | INDUSTRY: {industry} | BUDGET: {budget} | TARGET: {target_market}
GTM CHANNELS:
{gtm_channels_text}
LAUNCH STRATEGY: {gtm.get("launch_strategy")}
ACQUISITION: {gtm.get("acquisition_strategy")}
PRICING: {gtm.get("pricing_recommendation")}
{_C}
Write a phased GTM plan for a {startup_type} with {budget} budget:
1. phase1_launch (0-30 days): Exact tactics, which channels first, what success looks like at day 30.
2. phase2_growth (30-90 days): Scale what worked. Name specific metrics to double or channels to expand.
3. phase3_scale (90-180 days): Systematise acquisition, prepare for 10x growth, fundraising positioning.
4. channel_priorities (5 items): "Channel: rationale for {target_market}" ranked by ROI for this budget.
5. key_kpis (5-7): Specific metrics with targets — e.g. "CAC < $40", "Month 3 MRR > $5k".
6. budget_guidance: How to split {budget} across channels and phases with % allocations.""")

    # ── Call 10 — Risks Detailed ───────────────────────────────────────────────
    p3_risks = _s(fllm, RisksDetailedSchema, f"""Write the risk assessment section.

STARTUP: {idea} | INDUSTRY: {industry} | BUDGET: {budget}
IDENTIFIED RISKS: {_bullets(section3.risks)}
SWOT THREATS: {_bullets(section2.threats)}
COMPETITORS: {", ".join(competitors_named)}
MARKET: {market.get("market_size")}, {market.get("growth_rate")}
{_C}
Format each risk as: "[High/Medium/Low] Description. Mitigation: action."
1. business_risks (3-4): Revenue model, pricing sensitivity, partnership dependency.
2. market_risks (3-4): Demand validation, timing, regulatory risk in {industry}.
3. technical_risks (3-4): Build complexity, AI reliability, data privacy, scalability.
4. execution_risks (3-4): Budget {budget}, team gaps, timeline, key-person dependency.
5. overall_risk_level: Single word — "Low", "Medium", "High", or "Critical".
6. top_risk_mitigations (5): Highest-impact actions ordered by urgency.""")

    # ── Call 11 — Financial Considerations ────────────────────────────────────
    p3_financial = _s(fllm, FinancialConsiderationsSchema, f"""Write the financial analysis section for a startup advisor report.

STARTUP: {idea} | INDUSTRY: {industry} | BUDGET: {budget}
MARKET: {market.get("market_size")} | GROWTH: {market.get("growth_rate")}
PRICING: {gtm.get("pricing_recommendation")}
ACQUISITION: {gtm.get("acquisition_strategy")}
{_C}
All strings — no nested objects. Write with real numbers:
1. revenue_model: Each revenue stream and how it generates cash, referencing pricing above.
2. pricing_strategy: Specific tiers with dollar amounts, conversion assumptions, Year 1 revenue target.
3. unit_economics_estimate: CAC estimate, LTV estimate, LTV:CAC ratio with stated assumptions realistic for {industry}.
4. monthly_burn_estimate: Lean team burn for {budget} budget. Break into team/infra/marketing.
5. runway_analysis: How many months does {budget} last? What must be achieved before runway ends?
6. break_even_timeline: How many customers to break even? When realistically achievable?
7. funding_requirements: How much capital for Series A/seed and what milestones unlock it?
8. key_financial_risks (4-5): Specific risks — churn, CAC inflation, delayed revenue.""")

    # ── Call 12 — Technical Considerations ────────────────────────────────────
    p3_technical = _s(fllm, TechnicalConsiderationsSchema, f"""Write the technical section for a {startup_type} startup advisor report.

STARTUP: {idea} | INDUSTRY: {industry} | BUDGET: {budget} | TARGET: {target_market}
{_C}
All strings — no nested objects. Write:
1. recommended_tech_stack: Specific technologies for frontend, backend, database, AI/ML, hosting. Justify each for {budget} budget.
2. mvp_feature_scope (5-7 items): Essential features for first paying customer only. Be ruthless.
3. build_vs_buy_recommendations: What to build vs use APIs/SaaS. Name specific tools (e.g. "Use Stripe for billing").
4. scalability_approach: Architectural decisions from day 1 to avoid rewriting at 10x scale.
5. key_technical_risks (4-5): Specific risks with mitigation. Include {industry}-specific concerns (e.g. HIPAA, SOC2).
6. development_timeline_estimate: Realistic weeks to first paying customer with milestones.
7. technical_team_requirements: Exact roles needed, hiring order, contractor vs full-time for {budget}.""")

    # ── Call 13 — Final Recommendations ───────────────────────────────────────
    p3_final_recs = _s(fllm, FinalRecommendationsSchema, f"""Write the final action plan for a startup advisor report.

STARTUP: {idea} | INDUSTRY: {industry} | BUDGET: {budget}
SWOT (top items):
  Strengths:     {_bullets(section2.strengths)}
  Weaknesses:    {_bullets(section2.weaknesses)}
  Opportunities: {_bullets(section2.opportunities)}
  Threats:       {_bullets(section2.threats)}
RISKS: {_bullets(section3.risks)}
RECOMMENDATIONS: {_bullets(section3.recommendations)}
GTM: {gtm.get("pricing_recommendation")} | Channels: {gtm.get("channels", [])[:3]}
{_C}
Write a 3-phase action plan — every item specific to THIS startup:
1. immediate_actions (5-7): First 30 days. Name specific tools, channels, deliverables.
2. short_term_goals (5-7): 30-90 days with measurable success criteria.
3. medium_term_goals (5-7): 90-180 days oriented toward scale and fundraise readiness.
4. critical_success_factors (4-5): Things that MUST go right. Reference named competitors or market data.
5. pivot_indicators (3-5): Measurable signals the model isn't working — e.g. "If CAC > $X after 60 days".""")

    # ── Call 14 — Investor Readiness ──────────────────────────────────────────
    p3_investor = _s(fllm, InvestorReadinessSchema, f"""Score investor readiness for a potential investment.

STARTUP: {idea} | TYPE: {startup_type} | INDUSTRY: {industry} | BUDGET: {budget}
REPORT SIGNALS:
  Overall Score: {section4.overall_score}/10
  Market: {market.get("market_size")}, {market.get("growth_rate")}, {market.get("opportunity_score")}/10
  Audience Fit: {market.get("target_audience_fit")}
  Competitors: {", ".join(competitors_named)}
  Top Strengths: {_bullets(section2.strengths)}
  Top Weaknesses: {_bullets(section2.weaknesses)}
  Key Risks: {_bullets(section3.risks)}
  Verdict: {section4.verdict}
{_C}
Score each 0.0-10.0 consistent with signals above — do not inflate:
- overall_score: Weighted average of the 5 dimensions.
- market_attractiveness_score: Based on {market.get("market_size")} and {market.get("growth_rate")}.
- product_differentiation_score: Based on moat vs {", ".join(competitors_named[:2]) if competitors_named else "identified competitors"}.
- execution_capability_score: Infer from budget {budget} adequacy and idea clarity.
- financial_viability_score: Based on pricing model and unit economics potential.
- scalability_potential_score: Can this reach $10M+ ARR? Score accordingly.
investor_readiness_summary (2-3 sentences): Honest assessment citing specific numbers.
investor_strengths (4-5): What will resonate with angels/VCs — reference actual data.
gaps_to_address_before_raise (4-5): Specific actionable gaps referencing weaknesses/risks above.""")

    # ── Additional analysis from generic worker — use raw text, no polishing call
    worker_results = state.get("worker_results", {})
    additional_analysis: dict = {}
    for task_name, task_data in worker_results.items():
        raw = task_data.get("result", str(task_data)) if isinstance(task_data, dict) else str(task_data)
        # Trim to ~250 words without an extra LLM call
        words = raw.split()
        additional_analysis[task_name] = " ".join(words[:250])

    # ── Assemble ──────────────────────────────────────────────────────────────
    return {"report": {
        "executive_summary":           section1.executive_summary,
        "startup_overview":            section1.startup_overview,
        "key_findings":                section1.key_findings,
        "strengths":                   section2.strengths,
        "weaknesses":                  section2.weaknesses,
        "opportunities":               section2.opportunities,
        "threats":                     section2.threats,
        "recommendations":             section3.recommendations,
        "risks":                       section3.risks,
        "next_steps":                  section3.next_steps,
        "overall_score":               section4.overall_score,
        "verdict":                     section4.verdict,
        "additional_analysis":         additional_analysis,
        "executive_summary_expanded":  p3_exec.model_dump(),
        "startup_overview_expanded":   p3_overview.model_dump(),
        "market_opportunities":        p3_market.model_dump(),
        "competitor_comparison":       p3_competitor.model_dump(),
        "gtm_breakdown":               p3_gtm.model_dump(),
        "risks_detailed":              p3_risks.model_dump(),
        "financial_considerations":    p3_financial.model_dump(),
        "technical_considerations":    p3_technical.model_dump(),
        "final_recommendations":       p3_final_recs.model_dump(),
        "investor_readiness":          p3_investor.model_dump(),
    }}
