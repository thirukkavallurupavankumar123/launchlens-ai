from pydantic import BaseModel, Field
from typing import List, Dict


# ── Phase 2 section schemas (used by report_agent multi-call approach) ────────

class SectionSummary(BaseModel):

    executive_summary: str = Field(
        description="Detailed executive summary, 200-300 words"
    )

    startup_overview: str = Field(
        description="Overview of startup idea and value proposition"
    )

    key_findings: List[str] = Field(
        description="5-7 most important findings from all analyses"
    )


class SectionSWOT(BaseModel):

    strengths: List[str] = Field(
        description="4-6 key startup strengths"
    )

    weaknesses: List[str] = Field(
        description="4-6 key startup weaknesses"
    )

    opportunities: List[str] = Field(
        description="4-6 market opportunities"
    )

    threats: List[str] = Field(
        description="4-6 external threats"
    )


class SectionActions(BaseModel):

    recommendations: List[str] = Field(
        description="5-7 actionable recommendations"
    )

    risks: List[str] = Field(
        description="5-7 major business risks"
    )

    next_steps: List[str] = Field(
        description="5-7 concrete immediate next actions"
    )


class SectionVerdict(BaseModel):

    overall_score: float = Field(
        description="Overall startup score between 0 and 10"
    )

    verdict: str = Field(
        description="Final verdict about startup potential, 100-150 words"
    )


# ── Phase 3 section schemas ────────────────────────────────────────────────────

class ExecutiveSummaryExpandedSchema(BaseModel):

    problem_statement: str = Field(
        description="The core problem being solved — 2-3 sentences"
    )

    solution_overview: str = Field(
        description="How this startup solves the problem — 2-3 sentences"
    )

    market_opportunity: str = Field(
        description="Size and nature of the market opportunity — 2-3 sentences"
    )

    business_model_summary: str = Field(
        description="How the startup makes money — 2-3 sentences"
    )

    competitive_edge: str = Field(
        description="Key differentiator vs competitors — 2-3 sentences"
    )

    investment_thesis: str = Field(
        description="Why this startup deserves investment or attention — 2-3 sentences"
    )


class StartupOverviewExpandedSchema(BaseModel):

    problem_in_depth: str = Field(
        description="Detailed description of the problem and its impact — 3-4 sentences"
    )

    solution_detail: str = Field(
        description="Detailed description of the proposed solution — 3-4 sentences"
    )

    core_product_features: List[str] = Field(
        description="5-7 core product or service features"
    )

    business_model: str = Field(
        description="Detailed business model — revenue streams, pricing, delivery"
    )

    target_customer_profile: str = Field(
        description="Detailed ideal customer profile with demographics and psychographics"
    )

    unique_value_proposition: str = Field(
        description="Single compelling UVP statement"
    )


class MarketOpportunitiesSchema(BaseModel):

    tam_estimate: str = Field(
        description="Total Addressable Market with size estimate and rationale"
    )

    sam_estimate: str = Field(
        description="Serviceable Addressable Market with estimate and rationale"
    )

    som_estimate: str = Field(
        description="Serviceable Obtainable Market for years 1-3 with rationale"
    )

    key_growth_drivers: List[str] = Field(
        description="4-6 macro/market trends driving growth in this sector"
    )

    target_customer_segments: List[str] = Field(
        description="3-5 distinct, addressable customer segments"
    )

    market_timing_assessment: str = Field(
        description="Why now is the right time to enter this market — 2-3 sentences"
    )

    untapped_opportunities: List[str] = Field(
        description="3-5 underserved niches or white spaces this startup can capture"
    )


class CompetitorComparisonSchema(BaseModel):

    competitive_positioning: str = Field(
        description="Where this startup sits in the competitive landscape — 2-3 sentences"
    )

    differentiation_strategy: str = Field(
        description="How to differentiate from key competitors — 2-3 sentences"
    )

    competitive_moat: str = Field(
        description="Sustainable competitive advantage — 2-3 sentences"
    )

    market_gaps: List[str] = Field(
        description="4-5 gaps in competitor offerings this startup can fill"
    )

    competitive_threats: List[str] = Field(
        description="3-5 competitive threats — new entrants, incumbents pivoting, etc."
    )

    recommended_positioning: str = Field(
        description="Recommended market positioning statement"
    )


class GTMBreakdownSchema(BaseModel):

    phase1_launch: str = Field(
        description="0-30 day launch plan with specific actions"
    )

    phase2_growth: str = Field(
        description="30-90 day growth plan with specific actions"
    )

    phase3_scale: str = Field(
        description="90-180 day scale plan with specific actions"
    )

    channel_priorities: List[str] = Field(
        description="Top 5 channels ranked by priority with one-line rationale each"
    )

    key_kpis: List[str] = Field(
        description="5-7 KPIs to track from day one"
    )

    budget_guidance: str = Field(
        description="How to allocate the stated budget across channels and phases"
    )


class RisksDetailedSchema(BaseModel):

    business_risks: List[str] = Field(
        description="3-4 business model risks — format: [Severity] Risk description. Mitigation: ..."
    )

    market_risks: List[str] = Field(
        description="3-4 market risks — format: [Severity] Risk description. Mitigation: ..."
    )

    technical_risks: List[str] = Field(
        description="3-4 technical/product risks — format: [Severity] Risk description. Mitigation: ..."
    )

    execution_risks: List[str] = Field(
        description="3-4 execution/team risks — format: [Severity] Risk description. Mitigation: ..."
    )

    overall_risk_level: str = Field(
        description="Overall risk level: Low / Medium / High / Critical"
    )

    top_risk_mitigations: List[str] = Field(
        description="5 most important risk mitigation actions to take immediately"
    )


class FinancialConsiderationsSchema(BaseModel):

    revenue_model: str = Field(
        description="Detailed description of revenue model and streams"
    )

    pricing_strategy: str = Field(
        description="Recommended pricing strategy with rationale and tier suggestions"
    )

    unit_economics_estimate: str = Field(
        description="Estimated CAC, LTV, and LTV:CAC ratio with assumptions"
    )

    monthly_burn_estimate: str = Field(
        description="Estimated monthly burn rate based on the stated budget"
    )

    runway_analysis: str = Field(
        description="How long the stated budget will last and what milestones to hit"
    )

    break_even_timeline: str = Field(
        description="Estimated timeline to break-even with key assumptions"
    )

    funding_requirements: str = Field(
        description="How much additional funding will be needed and when"
    )

    key_financial_risks: List[str] = Field(
        description="4-5 key financial risks that could derail the business"
    )


class TechnicalConsiderationsSchema(BaseModel):

    recommended_tech_stack: str = Field(
        description="Recommended technology stack with rationale for each layer"
    )

    mvp_feature_scope: List[str] = Field(
        description="5-7 must-have features to include in the MVP"
    )

    build_vs_buy_recommendations: str = Field(
        description="What to build in-house vs buy/integrate — with specific examples"
    )

    scalability_approach: str = Field(
        description="How to architect for scale from day one"
    )

    key_technical_risks: List[str] = Field(
        description="4-5 technical risks with brief mitigation strategies"
    )

    development_timeline_estimate: str = Field(
        description="Realistic timeline from now to MVP launch"
    )

    technical_team_requirements: str = Field(
        description="What technical roles are needed and when to hire them"
    )


class FinalRecommendationsSchema(BaseModel):

    immediate_actions: List[str] = Field(
        description="5-7 actions to take in the first 30 days — concrete and specific"
    )

    short_term_goals: List[str] = Field(
        description="5-7 goals to achieve in 30-90 days"
    )

    medium_term_goals: List[str] = Field(
        description="5-7 goals to achieve in 90-180 days"
    )

    critical_success_factors: List[str] = Field(
        description="4-5 factors that will determine success or failure"
    )

    pivot_indicators: List[str] = Field(
        description="3-5 specific signals that indicate the need to pivot"
    )


class InvestorReadinessSchema(BaseModel):

    overall_score: float = Field(
        description="Overall investor readiness score 0-10"
    )

    market_attractiveness_score: float = Field(
        description="Market attractiveness score 0-10"
    )

    product_differentiation_score: float = Field(
        description="Product differentiation score 0-10"
    )

    execution_capability_score: float = Field(
        description="Execution capability score 0-10 (infer from idea clarity and budget)"
    )

    financial_viability_score: float = Field(
        description="Financial viability score 0-10"
    )

    scalability_potential_score: float = Field(
        description="Scalability potential score 0-10"
    )

    investor_readiness_summary: str = Field(
        description="2-3 sentence assessment of overall investor readiness"
    )

    investor_strengths: List[str] = Field(
        description="4-5 characteristics that make this attractive to investors"
    )

    gaps_to_address_before_raise: List[str] = Field(
        description="4-5 specific gaps to close before approaching investors"
    )


# ── Full report schema (for documentation / validation reference) ──────────────

class ReportOutput(BaseModel):

    executive_summary: str = Field(description="Detailed executive summary")
    startup_overview: str = Field(description="Overview of startup idea and value proposition")
    key_findings: List[str] = Field(description="Most important findings from all analyses")
    strengths: List[str] = Field(description="Key startup strengths")
    weaknesses: List[str] = Field(description="Key startup weaknesses")
    opportunities: List[str] = Field(description="Business opportunities")
    threats: List[str] = Field(description="Business threats")
    recommendations: List[str] = Field(description="Actionable recommendations")
    risks: List[str] = Field(description="Major business risks")
    next_steps: List[str] = Field(description="Recommended immediate next actions")
    overall_score: float = Field(description="Overall startup score between 0 and 10")
    verdict: str = Field(description="Final verdict about startup potential")
    additional_analysis: Dict[str, str] = Field(
        default={}, description="Additional analyses from generic workers"
    )
