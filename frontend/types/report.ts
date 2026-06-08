export interface Competitor {
  name: string;
  competitor_type: string;
  description: string;
  target_market: string;
  strength: string;
  weakness: string;
  differentiation_opportunity: string;
}

export interface Report {
  // Phase 2 core fields
  executive_summary: string;
  startup_overview: string;
  key_findings: string[];
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  recommendations: string[];
  risks: string[];
  next_steps: string[];
  overall_score: number;
  verdict: string;
  additional_analysis: Record<string, string>;

  // Phase 3 expanded fields (optional for backward compat)
  executive_summary_expanded?: ExecutiveSummaryExpandedData;
  startup_overview_expanded?: StartupOverviewExpandedData;
  market_opportunities?: MarketOpportunitiesData;
  competitor_comparison?: CompetitorComparisonData;
  gtm_breakdown?: GTMBreakdownData;
  risks_detailed?: RisksDetailedData;
  financial_considerations?: FinancialConsiderationsData;
  technical_considerations?: TechnicalConsiderationsData;
  final_recommendations?: FinalRecommendationsData;
  investor_readiness?: InvestorReadinessData;
}

// ── Phase 3 section interfaces ─────────────────────────────────────────────

export interface ExecutiveSummaryExpandedData {
  problem_statement: string;
  solution_overview: string;
  market_opportunity: string;
  business_model_summary: string;
  competitive_edge: string;
  investment_thesis: string;
}

export interface StartupOverviewExpandedData {
  problem_in_depth: string;
  solution_detail: string;
  core_product_features: string[];
  business_model: string;
  target_customer_profile: string;
  unique_value_proposition: string;
}

export interface MarketOpportunitiesData {
  tam_estimate: string;
  sam_estimate: string;
  som_estimate: string;
  key_growth_drivers: string[];
  target_customer_segments: string[];
  market_timing_assessment: string;
  untapped_opportunities: string[];
}

export interface CompetitorComparisonData {
  competitive_positioning: string;
  differentiation_strategy: string;
  competitive_moat: string;
  market_gaps: string[];
  competitive_threats: string[];
  recommended_positioning: string;
}

export interface GTMBreakdownData {
  phase1_launch: string;
  phase2_growth: string;
  phase3_scale: string;
  channel_priorities: string[];
  key_kpis: string[];
  budget_guidance: string;
}

export interface RisksDetailedData {
  business_risks: string[];
  market_risks: string[];
  technical_risks: string[];
  execution_risks: string[];
  overall_risk_level: string;
  top_risk_mitigations: string[];
}

export interface FinancialConsiderationsData {
  revenue_model: string;
  pricing_strategy: string;
  unit_economics_estimate: string;
  monthly_burn_estimate: string;
  runway_analysis: string;
  break_even_timeline: string;
  funding_requirements: string;
  key_financial_risks: string[];
}

export interface TechnicalConsiderationsData {
  recommended_tech_stack: string;
  mvp_feature_scope: string[];
  build_vs_buy_recommendations: string;
  scalability_approach: string;
  key_technical_risks: string[];
  development_timeline_estimate: string;
  technical_team_requirements: string;
}

export interface FinalRecommendationsData {
  immediate_actions: string[];
  short_term_goals: string[];
  medium_term_goals: string[];
  critical_success_factors: string[];
  pivot_indicators: string[];
}

export interface InvestorReadinessData {
  overall_score: number;
  market_attractiveness_score: number;
  product_differentiation_score: number;
  execution_capability_score: number;
  financial_viability_score: number;
  scalability_potential_score: number;
  investor_readiness_summary: string;
  investor_strengths: string[];
  gaps_to_address_before_raise: string[];
}

// ── API response ───────────────────────────────────────────────────────────

export interface MarketAnalysis {
  market_size: string;
  growth_rate: string;
  opportunity_score: number;
  target_audience_fit: string;
  summary: string;
}

export interface GTMStrategy {
  channels: string[];
  launch_strategy: string;
  acquisition_strategy: string;
  partnership_opportunities: string[];
  pricing_recommendation: string;
}

export interface StartupResponse {
  success: boolean;
  report_id?: string | null;
  startup_type: string;
  report: Report;
  market_analysis: MarketAnalysis;
  competitor_analysis: { competitors: Competitor[] };
  gtm_strategy: GTMStrategy;
}
