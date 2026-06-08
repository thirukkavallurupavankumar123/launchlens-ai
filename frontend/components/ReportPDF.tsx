import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { StartupResponse } from "@/types/api";

interface Props {
  data: StartupResponse;
}

const C = {
  dark:    "#111827",
  primary: "#4f46e5",
  success: "#16a34a",
  warning: "#d97706",
  danger:  "#dc2626",
  gray:    "#6b7280",
  light:   "#f3f4f6",
  border:  "#e5e7eb",
  white:   "#ffffff",
  text:    "#374151",
};

const st = StyleSheet.create({
  page: { fontFamily: "Helvetica", fontSize: 10, color: C.text, paddingTop: 48, paddingBottom: 58, paddingHorizontal: 44, backgroundColor: C.white },
  coverPage: { paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0, backgroundColor: C.dark },
  coverTop:  { padding: 48, paddingBottom: 28 },
  coverBadge: { fontSize: 7, letterSpacing: 3, color: C.primary, marginBottom: 10 },
  coverTitle: { fontSize: 24, fontFamily: "Helvetica-Bold", color: C.white, marginBottom: 8, lineHeight: 1.2 },
  coverSub:   { fontSize: 11, color: "#9ca3af" },
  coverMeta:  { padding: 48, paddingTop: 24, backgroundColor: "#1f2937" },
  coverMetaRow: { flexDirection: "row", marginBottom: 24 },
  coverMetaItem:{ flex: 1 },
  coverLabel: { fontSize: 7, letterSpacing: 2, color: "#6b7280", marginBottom: 4 },
  coverValue: { fontSize: 12, fontFamily: "Helvetica-Bold", color: C.white },
  coverBottom:{ padding: 48, paddingTop: 28, backgroundColor: "#0f172a" },
  coverScore: { fontSize: 48, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  coverVerdict:{ fontSize: 11, color: "#d1d5db", lineHeight: 1.65, marginTop: 12 },
  heading: { fontFamily: "Helvetica-Bold", fontSize: 16, color: C.dark, marginBottom: 10, paddingBottom: 7, borderBottomWidth: 2, borderBottomColor: C.primary },
  subHead: { fontFamily: "Helvetica-Bold", fontSize: 11, color: C.dark, marginTop: 12, marginBottom: 5 },
  label:   { fontSize: 7, letterSpacing: 2, color: C.gray, marginBottom: 4, fontFamily: "Helvetica-Bold" },
  body:    { fontSize: 10, color: C.text, lineHeight: 1.6, marginBottom: 5 },
  bRow:  { flexDirection: "row", marginBottom: 4 },
  bDot:  { width: 14, fontSize: 10, color: C.primary },
  bText: { flex: 1, fontSize: 10, color: C.text, lineHeight: 1.5 },
  row:  { flexDirection: "row", gap: 10, marginBottom: 10 },
  col:  { flex: 1 },
  card:      { backgroundColor: C.light, padding: 10, borderRadius: 5, borderWidth: 1, borderColor: C.border },
  cardValue: { fontFamily: "Helvetica-Bold", fontSize: 13, color: C.dark, marginBottom: 2 },
  cardLabel: { fontSize: 8, color: C.gray },
  swotBox:   { flex: 1, padding: 10, borderRadius: 5 },
  swotTitle: { fontFamily: "Helvetica-Bold", fontSize: 8, letterSpacing: 1, marginBottom: 5 },
  swotItem:  { fontSize: 9, color: C.text, lineHeight: 1.45, marginBottom: 2 },
  phaseBox:  { flex: 1, padding: 10, borderRadius: 5, borderWidth: 1 },
  phaseLbl:  { fontFamily: "Helvetica-Bold", fontSize: 8, letterSpacing: 1, marginBottom: 3 },
  phaseRng:  { fontSize: 7, color: C.gray, marginBottom: 7 },
  phaseItm:  { fontSize: 9, color: C.text, lineHeight: 1.45, marginBottom: 2 },
  barBg:     { height: 5, backgroundColor: C.border, borderRadius: 3, marginBottom: 5 },
  verdictBox: { backgroundColor: C.dark, padding: 18, borderRadius: 7, marginTop: 14 },
  verdictTxt: { fontSize: 11, color: "#d1d5db", lineHeight: 1.7 },
  footer:     { position: "absolute", bottom: 22, left: 44, right: 44, flexDirection: "row", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: C.border, paddingTop: 5 },
  footerTxt:  { fontSize: 7, color: C.gray },
  spacer:     { marginBottom: 16 },
});

const sc = (v: number) => (v >= 8 ? C.success : v >= 6 ? C.warning : C.danger);
const safe = (x?: string[]) => x ?? [];

function Footer({ label }: { label: string }) {
  return (
    <View style={st.footer} fixed>
      <Text style={st.footerTxt}>Startup Intelligence Report</Text>
      <Text style={st.footerTxt}>{label}</Text>
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <View style={st.bRow}>
      <Text style={st.bDot}>›</Text>
      <Text style={st.bText}>{text}</Text>
    </View>
  );
}

function Numbered({ n, text }: { n: number; text: string }) {
  return (
    <View style={[st.bRow, { marginBottom: 5 }]}>
      <Text style={[st.bDot, { fontFamily: "Helvetica-Bold", color: C.primary }]}>{n}.</Text>
      <Text style={st.bText}>{text}</Text>
    </View>
  );
}

function MetricCards({ items }: { items: { label: string; value: string }[] }) {
  const rows: { label: string; value: string }[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return (
    <View>
      {rows.map((row, ri) => (
        <View key={ri} style={[st.row, { marginBottom: 8 }]}>
          {row.map((item) => (
            <View key={item.label} style={[st.card, st.col]}>
              <Text style={st.cardValue}>{item.value}</Text>
              <Text style={st.cardLabel}>{item.label}</Text>
            </View>
          ))}
          {row.length === 1 && <View style={st.col} />}
        </View>
      ))}
    </View>
  );
}

function ScoreBar({ score }: { score: number }) {
  return (
    <View style={st.barBg}>
      <View style={{ height: 5, width: `${Math.min(100, (score / 10) * 100)}%`, backgroundColor: sc(score), borderRadius: 3 }} />
    </View>
  );
}

export default function ReportPDF({ data }: Props) {
  const { report, market_analysis, competitor_analysis, gtm_strategy, startup_type } = data;
  const score = report.overall_score ?? 0;
  const date = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <Document title="Startup Intelligence Report" author="StartupIntel">

      {/* ── Cover Page ─────────────────────────────────────────────────── */}
      <Page size="A4" style={st.coverPage}>
        <View style={st.coverTop}>
          <Text style={st.coverBadge}>STARTUP INTELLIGENCE REPORT</Text>
          <Text style={st.coverTitle}>{(report.startup_overview ?? "").slice(0, 100)}</Text>
          <Text style={st.coverSub}>{startup_type} · {date}</Text>
        </View>
        <View style={st.coverMeta}>
          <View style={st.coverMetaRow}>
            {[
              ["MARKET SIZE",  market_analysis.market_size],
              ["GROWTH RATE",  market_analysis.growth_rate],
              ["AUDIENCE FIT", market_analysis.target_audience_fit],
            ].map(([lbl, val]) => (
              <View key={lbl} style={st.coverMetaItem}>
                <Text style={st.coverLabel}>{lbl}</Text>
                <Text style={st.coverValue}>{val}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={st.coverBottom}>
          <Text style={st.coverLabel}>OVERALL SCORE</Text>
          <View style={{ flexDirection: "row", alignItems: "flex-end" }}>
            <Text style={[st.coverScore, { color: sc(score) }]}>{score.toFixed(1)}</Text>
            <Text style={{ fontSize: 18, color: "#6b7280", marginBottom: 8, marginLeft: 4 }}>/10</Text>
          </View>
          <Text style={st.coverVerdict}>{report.verdict}</Text>
        </View>
      </Page>

      {/* ── Executive Summary ──────────────────────────────────────────── */}
      <Page size="A4" style={st.page}>
        <Text style={st.heading}>Executive Summary</Text>
        <Text style={st.body}>{report.executive_summary}</Text>

        {report.executive_summary_expanded && (
          <View style={st.spacer}>
            <View style={st.row}>
              {[
                ["PROBLEM",            report.executive_summary_expanded.problem_statement],
                ["SOLUTION",           report.executive_summary_expanded.solution_overview],
              ].map(([lbl, txt]) => (
                <View key={lbl} style={st.col}>
                  <Text style={st.label}>{lbl}</Text>
                  <Text style={st.body}>{txt}</Text>
                </View>
              ))}
            </View>
            <View style={st.row}>
              {[
                ["MARKET OPPORTUNITY", report.executive_summary_expanded.market_opportunity],
                ["BUSINESS MODEL",     report.executive_summary_expanded.business_model_summary],
              ].map(([lbl, txt]) => (
                <View key={lbl} style={st.col}>
                  <Text style={st.label}>{lbl}</Text>
                  <Text style={st.body}>{txt}</Text>
                </View>
              ))}
            </View>
            <Text style={st.label}>INVESTMENT THESIS</Text>
            <Text style={[st.body, { color: C.primary }]}>{report.executive_summary_expanded.investment_thesis}</Text>
          </View>
        )}

        <Text style={st.heading}>Key Findings</Text>
        {safe(report.key_findings).map((f, i) => <Numbered key={i} n={i + 1} text={f} />)}

        <Footer label="Executive Summary" />
      </Page>

      {/* ── Startup Profile ────────────────────────────────────────────── */}
      {report.startup_overview_expanded && (
        <Page size="A4" style={st.page}>
          <Text style={st.heading}>Startup Profile</Text>
          <View style={[st.card, { marginBottom: 14, backgroundColor: "#eff6ff", borderColor: "#bfdbfe" }]}>
            <Text style={st.label}>UNIQUE VALUE PROPOSITION</Text>
            <Text style={[st.body, { fontSize: 12, fontFamily: "Helvetica-Bold", color: "#1e40af", marginTop: 4 }]}>
              &quot;{report.startup_overview_expanded.unique_value_proposition}&quot;
            </Text>
          </View>
          <View style={st.row}>
            <View style={st.col}>
              <Text style={st.label}>THE PROBLEM</Text>
              <Text style={st.body}>{report.startup_overview_expanded.problem_in_depth}</Text>
            </View>
            <View style={st.col}>
              <Text style={st.label}>THE SOLUTION</Text>
              <Text style={st.body}>{report.startup_overview_expanded.solution_detail}</Text>
            </View>
          </View>
          <View style={st.row}>
            <View style={st.col}>
              <Text style={st.label}>BUSINESS MODEL</Text>
              <Text style={st.body}>{report.startup_overview_expanded.business_model}</Text>
            </View>
            <View style={st.col}>
              <Text style={st.label}>TARGET CUSTOMER</Text>
              <Text style={st.body}>{report.startup_overview_expanded.target_customer_profile}</Text>
            </View>
          </View>
          <Text style={st.subHead}>Core Product Features</Text>
          {safe(report.startup_overview_expanded.core_product_features).map((f, i) => (
            <Numbered key={i} n={i + 1} text={f} />
          ))}
          <Footer label="Startup Profile" />
        </Page>
      )}

      {/* ── Market Analysis ────────────────────────────────────────────── */}
      <Page size="A4" style={st.page}>
        <Text style={st.heading}>Market Analysis</Text>
        <MetricCards items={[
          { label: "Market Size",       value: market_analysis.market_size },
          { label: "Growth Rate",       value: market_analysis.growth_rate },
          { label: "Opportunity Score", value: `${market_analysis.opportunity_score}/10` },
          { label: "Audience Fit",      value: market_analysis.target_audience_fit },
        ]} />
        <Text style={st.body}>{market_analysis.summary}</Text>

        {report.market_opportunities && (
          <View>
            <Text style={st.subHead}>Market Sizing (TAM / SAM / SOM)</Text>
            <View style={[st.card, { marginBottom: 8 }]}>
              <Text style={st.cardLabel}>TAM — Total Addressable Market</Text>
              <Text style={[st.body, { marginTop: 3 }]}>{report.market_opportunities.tam_estimate}</Text>
            </View>
            <View style={st.row}>
              <View style={[st.card, st.col]}>
                <Text style={st.cardLabel}>SAM</Text>
                <Text style={[st.body, { marginTop: 3, fontSize: 9 }]}>{report.market_opportunities.sam_estimate}</Text>
              </View>
              <View style={[st.card, st.col]}>
                <Text style={st.cardLabel}>SOM (Year 1-3)</Text>
                <Text style={[st.body, { marginTop: 3, fontSize: 9 }]}>{report.market_opportunities.som_estimate}</Text>
              </View>
            </View>
            <Text style={st.subHead}>Growth Drivers</Text>
            {safe(report.market_opportunities.key_growth_drivers).map((d, i) => <Bullet key={i} text={d} />)}
            <Text style={st.subHead}>Market Timing</Text>
            <Text style={st.body}>{report.market_opportunities.market_timing_assessment}</Text>
            <Text style={st.subHead}>Untapped Opportunities</Text>
            {safe(report.market_opportunities.untapped_opportunities).map((o, i) => <Bullet key={i} text={o} />)}
          </View>
        )}
        <Footer label="Market Analysis" />
      </Page>

      {/* ── SWOT ───────────────────────────────────────────────────────── */}
      <Page size="A4" style={st.page}>
        <Text style={st.heading}>SWOT Analysis</Text>
        <View style={st.row}>
          <View style={[st.swotBox, st.col, { backgroundColor: "#f0fdf4", borderWidth: 1, borderColor: "#bbf7d0" }]}>
            <Text style={[st.swotTitle, { color: C.success }]}>STRENGTHS</Text>
            {safe(report.strengths).map((x, i) => <Text key={i} style={st.swotItem}>› {x}</Text>)}
          </View>
          <View style={[st.swotBox, st.col, { backgroundColor: "#fef2f2", borderWidth: 1, borderColor: "#fecaca" }]}>
            <Text style={[st.swotTitle, { color: C.danger }]}>WEAKNESSES</Text>
            {safe(report.weaknesses).map((x, i) => <Text key={i} style={st.swotItem}>› {x}</Text>)}
          </View>
        </View>
        <View style={st.row}>
          <View style={[st.swotBox, st.col, { backgroundColor: "#eff6ff", borderWidth: 1, borderColor: "#bfdbfe" }]}>
            <Text style={[st.swotTitle, { color: C.primary }]}>OPPORTUNITIES</Text>
            {safe(report.opportunities).map((x, i) => <Text key={i} style={st.swotItem}>› {x}</Text>)}
          </View>
          <View style={[st.swotBox, st.col, { backgroundColor: "#fffbeb", borderWidth: 1, borderColor: "#fde68a" }]}>
            <Text style={[st.swotTitle, { color: C.warning }]}>THREATS</Text>
            {safe(report.threats).map((x, i) => <Text key={i} style={st.swotItem}>› {x}</Text>)}
          </View>
        </View>
        <Footer label="SWOT Analysis" />
      </Page>

      {/* ── Competitive Analysis ───────────────────────────────────────── */}
      <Page size="A4" style={st.page}>
        <Text style={st.heading}>Competitive Analysis</Text>
        {(competitor_analysis.competitors ?? []).slice(0, 5).map((c, i) => (
          <View key={i} style={{ marginBottom: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: C.border }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 4 }}>
              <Text style={[st.subHead, { marginTop: 0, marginBottom: 0 }]}>{c.name}</Text>
              <Text style={{ fontSize: 8, color: C.white, backgroundColor: C.gray, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>{c.competitor_type}</Text>
            </View>
            <Text style={st.body}>{c.description}</Text>
            <View style={st.row}>
              <View style={st.col}>
                <Text style={[st.label, { color: C.success }]}>STRENGTH</Text>
                <Text style={[st.body, { color: C.success }]}>{c.strength}</Text>
              </View>
              <View style={st.col}>
                <Text style={[st.label, { color: C.danger }]}>WEAKNESS</Text>
                <Text style={[st.body, { color: C.danger }]}>{c.weakness}</Text>
              </View>
            </View>
            <Text style={st.label}>DIFFERENTIATION OPPORTUNITY</Text>
            <Text style={[st.body, { color: C.primary }]}>{c.differentiation_opportunity}</Text>
          </View>
        ))}
        {report.competitor_comparison && (
          <View>
            <Text style={st.subHead}>Competitive Moat</Text>
            <Text style={st.body}>{report.competitor_comparison.competitive_moat}</Text>
            <Text style={st.subHead}>Market Gaps</Text>
            {safe(report.competitor_comparison.market_gaps).map((g, i) => <Bullet key={i} text={g} />)}
          </View>
        )}
        <Footer label="Competitive Analysis" />
      </Page>

      {/* ── GTM Strategy ──────────────────────────────────────────────── */}
      <Page size="A4" style={st.page}>
        <Text style={st.heading}>Go-To-Market Strategy</Text>
        <Text style={st.subHead}>Top Channels</Text>
        {safe(gtm_strategy.channels).map((c, i) => <Numbered key={i} n={i + 1} text={c} />)}
        <View style={st.row}>
          <View style={st.col}>
            <Text style={st.label}>LAUNCH STRATEGY</Text>
            <Text style={st.body}>{gtm_strategy.launch_strategy}</Text>
          </View>
          <View style={st.col}>
            <Text style={st.label}>PRICING</Text>
            <Text style={st.body}>{gtm_strategy.pricing_recommendation}</Text>
          </View>
        </View>
        {report.gtm_breakdown && (
          <View>
            <Text style={st.subHead}>Phased Execution Plan</Text>
            <View style={st.row}>
              <View style={[st.phaseBox, st.col, { backgroundColor: "#fef2f2", borderColor: "#fecaca" }]}>
                <Text style={[st.phaseLbl, { color: C.danger }]}>PHASE 1 — LAUNCH</Text>
                <Text style={st.phaseRng}>0 – 30 days</Text>
                <Text style={st.phaseItm}>{report.gtm_breakdown.phase1_launch}</Text>
              </View>
              <View style={[st.phaseBox, st.col, { backgroundColor: "#fffbeb", borderColor: "#fde68a" }]}>
                <Text style={[st.phaseLbl, { color: C.warning }]}>PHASE 2 — GROWTH</Text>
                <Text style={st.phaseRng}>30 – 90 days</Text>
                <Text style={st.phaseItm}>{report.gtm_breakdown.phase2_growth}</Text>
              </View>
            </View>
            <View style={[st.phaseBox, { backgroundColor: "#f0fdf4", borderColor: "#bbf7d0", marginBottom: 10 }]}>
              <Text style={[st.phaseLbl, { color: C.success }]}>PHASE 3 — SCALE</Text>
              <Text style={st.phaseRng}>90 – 180 days</Text>
              <Text style={st.phaseItm}>{report.gtm_breakdown.phase3_scale}</Text>
            </View>
            <Text style={st.subHead}>Key KPIs</Text>
            {safe(report.gtm_breakdown.key_kpis).map((k, i) => <Bullet key={i} text={k} />)}
          </View>
        )}
        <Footer label="GTM Strategy" />
      </Page>

      {/* ── Financial + Technical ─────────────────────────────────────── */}
      <Page size="A4" style={st.page}>
        {report.financial_considerations && (
          <View>
            <Text style={st.heading}>Financial Considerations</Text>
            <MetricCards items={[
              { label: "Monthly Burn",   value: report.financial_considerations.monthly_burn_estimate },
              { label: "Runway",         value: report.financial_considerations.runway_analysis },
              { label: "Break-Even",     value: report.financial_considerations.break_even_timeline },
              { label: "Funding Needed", value: report.financial_considerations.funding_requirements },
            ]} />
            <View style={st.row}>
              <View style={st.col}>
                <Text style={st.label}>REVENUE MODEL</Text>
                <Text style={st.body}>{report.financial_considerations.revenue_model}</Text>
              </View>
              <View style={st.col}>
                <Text style={st.label}>PRICING STRATEGY</Text>
                <Text style={st.body}>{report.financial_considerations.pricing_strategy}</Text>
              </View>
            </View>
            <Text style={st.label}>UNIT ECONOMICS</Text>
            <Text style={st.body}>{report.financial_considerations.unit_economics_estimate}</Text>
            <Text style={st.subHead}>Key Financial Risks</Text>
            {safe(report.financial_considerations.key_financial_risks).map((r, i) => <Bullet key={i} text={r} />)}
          </View>
        )}
        {report.technical_considerations && (
          <View style={{ marginTop: 16 }}>
            <Text style={st.heading}>Technical Considerations</Text>
            <Text style={st.label}>RECOMMENDED TECH STACK</Text>
            <Text style={st.body}>{report.technical_considerations.recommended_tech_stack}</Text>
            <Text style={st.subHead}>MVP Feature Scope</Text>
            {safe(report.technical_considerations.mvp_feature_scope).map((f, i) => <Numbered key={i} n={i + 1} text={f} />)}
            <View style={st.row}>
              <View style={st.col}>
                <Text style={st.label}>BUILD VS BUY</Text>
                <Text style={st.body}>{report.technical_considerations.build_vs_buy_recommendations}</Text>
              </View>
              <View style={st.col}>
                <Text style={st.label}>TIMELINE TO MVP</Text>
                <Text style={st.body}>{report.technical_considerations.development_timeline_estimate}</Text>
              </View>
            </View>
          </View>
        )}
        <Footer label="Financial & Technical" />
      </Page>

      {/* ── Risk Assessment ────────────────────────────────────────────── */}
      <Page size="A4" style={st.page}>
        <Text style={st.heading}>Risk Assessment</Text>
        {report.risks_detailed ? (
          <View>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", marginBottom: 12 }}>
              <Text style={{ fontSize: 9, fontFamily: "Helvetica-Bold", color: C.white, backgroundColor: C.danger, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 }}>
                {report.risks_detailed.overall_risk_level} Risk
              </Text>
            </View>
            <View style={st.row}>
              {([["BUSINESS RISKS", report.risks_detailed.business_risks], ["MARKET RISKS", report.risks_detailed.market_risks]] as [string, string[]][]).map(([lbl, items]) => (
                <View key={lbl} style={st.col}>
                  <Text style={st.subHead}>{lbl}</Text>
                  {safe(items).map((r, i) => <Bullet key={i} text={r} />)}
                </View>
              ))}
            </View>
            <View style={st.row}>
              {([["TECHNICAL RISKS", report.risks_detailed.technical_risks], ["EXECUTION RISKS", report.risks_detailed.execution_risks]] as [string, string[]][]).map(([lbl, items]) => (
                <View key={lbl} style={st.col}>
                  <Text style={st.subHead}>{lbl}</Text>
                  {safe(items).map((r, i) => <Bullet key={i} text={r} />)}
                </View>
              ))}
            </View>
            <Text style={st.subHead}>Top Mitigations</Text>
            {safe(report.risks_detailed.top_risk_mitigations).map((m, i) => <Numbered key={i} n={i + 1} text={m} />)}
          </View>
        ) : (
          safe(report.risks).map((r, i) => <Bullet key={i} text={r} />)
        )}
        <Footer label="Risk Assessment" />
      </Page>

      {/* ── Recommendations + Investor Readiness + Verdict ─────────────── */}
      <Page size="A4" style={st.page}>
        {report.final_recommendations && (
          <View>
            <Text style={st.heading}>Final Action Plan</Text>
            <View style={st.row}>
              <View style={[st.phaseBox, st.col, { backgroundColor: "#fef2f2", borderColor: "#fecaca" }]}>
                <Text style={[st.phaseLbl, { color: C.danger }]}>0–30 DAYS</Text>
                {safe(report.final_recommendations.immediate_actions).map((a, i) => <Text key={i} style={st.phaseItm}>› {a}</Text>)}
              </View>
              <View style={[st.phaseBox, st.col, { backgroundColor: "#fffbeb", borderColor: "#fde68a" }]}>
                <Text style={[st.phaseLbl, { color: C.warning }]}>30–90 DAYS</Text>
                {safe(report.final_recommendations.short_term_goals).map((g, i) => <Text key={i} style={st.phaseItm}>› {g}</Text>)}
              </View>
            </View>
            <View style={[st.phaseBox, { backgroundColor: "#f0fdf4", borderColor: "#bbf7d0", marginBottom: 14 }]}>
              <Text style={[st.phaseLbl, { color: C.success }]}>90–180 DAYS</Text>
              {safe(report.final_recommendations.medium_term_goals).map((g, i) => <Text key={i} style={st.phaseItm}>› {g}</Text>)}
            </View>
          </View>
        )}

        {report.investor_readiness && (
          <View>
            <Text style={st.heading}>Investor Readiness Score</Text>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12, gap: 10 }}>
              <Text style={{ fontSize: 34, fontFamily: "Helvetica-Bold", color: sc(report.investor_readiness.overall_score) }}>
                {report.investor_readiness.overall_score.toFixed(1)}
              </Text>
              <Text style={{ fontSize: 14, color: C.gray, alignSelf: "flex-end", marginBottom: 5 }}>/10</Text>
              <Text style={[st.body, { flex: 1, marginBottom: 0 }]}>{report.investor_readiness.investor_readiness_summary}</Text>
            </View>
            {([
              ["Market Attractiveness",   report.investor_readiness.market_attractiveness_score],
              ["Product Differentiation", report.investor_readiness.product_differentiation_score],
              ["Execution Capability",    report.investor_readiness.execution_capability_score],
              ["Financial Viability",     report.investor_readiness.financial_viability_score],
              ["Scalability Potential",   report.investor_readiness.scalability_potential_score],
            ] as [string, number][]).map(([lbl, v]) => (
              <View key={lbl} style={{ flexDirection: "row", alignItems: "center", marginBottom: 5, gap: 8 }}>
                <Text style={{ width: 136, fontSize: 9, color: C.text }}>{lbl}</Text>
                <ScoreBar score={v} />
                <Text style={{ width: 24, fontSize: 9, fontFamily: "Helvetica-Bold", color: sc(v), textAlign: "right" }}>{v.toFixed(1)}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={st.verdictBox}>
          <Text style={[st.label, { color: "#6b7280", marginBottom: 6 }]}>FINAL VERDICT</Text>
          <Text style={st.verdictTxt}>{report.verdict}</Text>
        </View>

        <Footer label="Recommendations & Verdict" />
      </Page>

    </Document>
  );
}
