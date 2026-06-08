"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { analyzeStartup } from "@/services/api";
import { StartupResponse } from "@/types/api";

// Form & utilities
import StartupForm from "@/components/StartupForm";
import DownloadReportButton from "@/components/DownloadReportButton";
import ErrorState from "@/components/ErrorState";
import { FullReportSkeleton } from "@/components/LoadingSkeletons";

// Report sections
import DashboardHeader from "@/components/DashboardHeader";
import ScoreCard from "@/components/ScoreCard";
import ScoreGauge from "@/components/ScoreGauge";
import MarketAnalysisCard from "@/components/MarketAnalysisCard";
import ExecutiveSummaryExpanded from "@/components/ExecutiveSummaryExpanded";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import StartupOverviewExpanded from "@/components/StartupOverviewExpanded";
import KeyFindings from "@/components/KeyFindings";
import MarketOpportunitiesSection from "@/components/MarketOpportunitiesSection";
import SWOTChart from "@/components/SWOTChart";
import SWOTSection from "@/components/SWOTSection";
import CompetitorTable from "@/components/CompetitorTable";
import CompetitorComparisonSection from "@/components/CompetitorComparisonSection";
import GTMChannelsChart from "@/components/GTMChannelsChart";
import GTMSection from "@/components/GTMSection";
import GTMBreakdown from "@/components/GTMBreakdown";
import AdditionalAnalysisSection from "@/components/AdditionalAnalysisSection";
import RisksDetailed from "@/components/RisksDetailed";
import FinancialConsiderations from "@/components/FinancialConsiderations";
import TechnicalConsiderations from "@/components/TechnicalConsiderations";
import FinalRecommendations from "@/components/FinalRecommendations";
import InvestorReadinessScore from "@/components/InvestorReadinessScore";
import VerdictCard from "@/components/VerdictCard";

// ── Save banner shown after analysis for unauthenticated users ───────────────
function SaveBanner({ reportId }: { reportId: string | null }) {
  if (reportId) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-3 text-sm text-green-800 flex items-center gap-2">
        <span className="font-semibold">✓ Report saved</span> — view it in{" "}
        <a href="/history" className="underline font-medium">History</a>
      </div>
    );
  }
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-3 text-sm text-blue-800 flex items-center justify-between gap-4 flex-wrap">
      <span>
        <span className="font-semibold">Not saved.</span> Log in to save and revisit this report.
      </span>
      <a href="/login" className="px-4 py-1.5 bg-blue-700 text-white rounded-lg text-xs font-semibold hover:bg-blue-800">
        Log in
      </a>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function Home() {
  const { token } = useAuth();

  const [idea, setIdea] = useState("");
  const [industry, setIndustry] = useState("");
  const [targetMarket, setTargetMarket] = useState("");
  const [budget, setBudget] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<StartupResponse | null>(null);

  const handleAnalyze = async () => {
    setError(null);
    setData(null);
    setLoading(true);
    try {
      const result = await analyzeStartup(
        { idea, industry, target_market: targetMarket, budget },
        token
      );
      setData(result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-8">

        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            LaunchLens
          </h1>
          <p className="text-base text-gray-500">
            See Your Startup Before You Build It
          </p>
        </div>

        <StartupForm
          idea={idea}
          industry={industry}
          targetMarket={targetMarket}
          budget={budget}
          setIdea={setIdea}
          setIndustry={setIndustry}
          setTargetMarket={setTargetMarket}
          setBudget={setBudget}
          loading={loading}
          onAnalyze={handleAnalyze}
        />

        {/* Loading skeleton */}
        {loading && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-3 text-sm text-blue-700 flex items-center gap-3">
              <span className="inline-block w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
              Running 14 AI analysis calls — this takes 60–120 seconds…
            </div>
            <FullReportSkeleton />
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <ErrorState message={error} onRetry={handleAnalyze} />
        )}

        {/* Results */}
        {data && !loading && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <SaveBanner reportId={data.report_id ?? null} />
              <div className="flex-shrink-0">
                <DownloadReportButton data={data} idea={idea} industry={industry} />
              </div>
            </div>

            <div id="startup-report" className="space-y-8 bg-white p-4 sm:p-6 rounded-xl shadow-sm">

              <DashboardHeader startupName={idea} industry={industry} />

              <div className="grid sm:grid-cols-2 gap-6">
                <ScoreCard score={data.report.overall_score} />
                <ScoreGauge score={data.report.overall_score} />
              </div>

              <MarketAnalysisCard
                marketSize={data.market_analysis.market_size}
                growthRate={data.market_analysis.growth_rate}
                opportunityScore={data.market_analysis.opportunity_score}
                targetAudienceFit={data.market_analysis.target_audience_fit}
              />

              {data.report.executive_summary_expanded && (
                <ExecutiveSummaryExpanded data={data.report.executive_summary_expanded} />
              )}
              <ExecutiveSummary summary={data.report.executive_summary} />

              {data.report.startup_overview_expanded && (
                <StartupOverviewExpanded data={data.report.startup_overview_expanded} />
              )}

              <KeyFindings findings={data.report.key_findings} />

              {data.report.market_opportunities && (
                <MarketOpportunitiesSection data={data.report.market_opportunities} />
              )}

              <SWOTChart
                strengths={data.report.strengths}
                weaknesses={data.report.weaknesses}
                opportunities={data.report.opportunities}
                threats={data.report.threats}
              />
              <SWOTSection
                strengths={data.report.strengths}
                weaknesses={data.report.weaknesses}
                opportunities={data.report.opportunities}
                threats={data.report.threats}
              />

              <CompetitorTable competitors={data.competitor_analysis.competitors} />
              {data.report.competitor_comparison && (
                <CompetitorComparisonSection data={data.report.competitor_comparison} />
              )}

              <GTMChannelsChart channels={data.gtm_strategy.channels} />
              <GTMSection
                channels={data.gtm_strategy.channels}
                launchStrategy={data.gtm_strategy.launch_strategy}
                acquisitionStrategy={data.gtm_strategy.acquisition_strategy}
                pricingRecommendation={data.gtm_strategy.pricing_recommendation}
              />
              {data.report.gtm_breakdown && (
                <GTMBreakdown data={data.report.gtm_breakdown} />
              )}

              <AdditionalAnalysisSection
                additionalAnalysis={data.report.additional_analysis ?? {}}
              />

              {data.report.risks_detailed && (
                <RisksDetailed data={data.report.risks_detailed} />
              )}
              {data.report.financial_considerations && (
                <FinancialConsiderations data={data.report.financial_considerations} />
              )}
              {data.report.technical_considerations && (
                <TechnicalConsiderations data={data.report.technical_considerations} />
              )}
              {data.report.final_recommendations && (
                <FinalRecommendations data={data.report.final_recommendations} />
              )}
              {data.report.investor_readiness && (
                <InvestorReadinessScore data={data.report.investor_readiness} />
              )}

              <VerdictCard verdict={data.report.verdict} />

            </div>
          </div>
        )}
      </div>
    </main>
  );
}
