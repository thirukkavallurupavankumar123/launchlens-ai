"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { fetchReportById } from "@/services/api";
import { StartupResponse } from "@/types/api";
import { FullReportSkeleton } from "@/components/LoadingSkeletons";

// Re-use all existing report display components
import DownloadReportButton from "@/components/DownloadReportButton";
import DashboardHeader from "@/components/DashboardHeader";
import ScoreCard from "@/components/ScoreCard";
import ScoreGauge from "@/components/ScoreGauge";
import MarketAnalysisCard from "@/components/MarketAnalysisCard";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import ExecutiveSummaryExpanded from "@/components/ExecutiveSummaryExpanded";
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

export default function ReportDetailPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [data, setData] = useState<StartupResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !token) {
      router.push("/login");
      return;
    }
    fetchReportById(id, token)
      .then((doc) => {
        setData({
          success: true,
          startup_type: doc.startup_type,
          report: doc.report,
          market_analysis: doc.market_analysis,
          competitor_analysis: doc.competitor_analysis,
          gtm_strategy: doc.gtm_strategy,
        });
      })
      .catch(() => setError("Report not found"))
      .finally(() => setLoading(false));
  }, [id, isAuthenticated, token, router]);

  if (loading) return <main className="max-w-7xl mx-auto p-8"><FullReportSkeleton /></main>;

  if (error || !data) {
    return (
      <main className="max-w-7xl mx-auto p-8 text-center space-y-4">
        <p className="text-red-600">{error || "Report not found"}</p>
        <Link href="/history" className="text-sm text-gray-600 hover:underline">← Back to History</Link>
      </main>
    );
  }

  const { report, market_analysis, competitor_analysis, gtm_strategy } = data;

  return (
    <main className="max-w-7xl mx-auto p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/history" className="text-sm text-gray-500 hover:text-gray-800">← History</Link>
        <DownloadReportButton data={data} idea={report.startup_overview} industry={data.startup_type} />
      </div>
      <div className="space-y-8">
        <DashboardHeader startupName={report.startup_overview} industry={data.startup_type} />
        <div className="grid md:grid-cols-2 gap-6">
          <ScoreCard score={report.overall_score} />
          <ScoreGauge score={report.overall_score} />
        </div>
        <MarketAnalysisCard marketSize={market_analysis.market_size} growthRate={market_analysis.growth_rate} opportunityScore={market_analysis.opportunity_score} targetAudienceFit={market_analysis.target_audience_fit} />
        {report.executive_summary_expanded && <ExecutiveSummaryExpanded data={report.executive_summary_expanded} />}
        <ExecutiveSummary summary={report.executive_summary} />
        {report.startup_overview_expanded && <StartupOverviewExpanded data={report.startup_overview_expanded} />}
        <KeyFindings findings={report.key_findings} />
        {report.market_opportunities && <MarketOpportunitiesSection data={report.market_opportunities} />}
        <SWOTChart strengths={report.strengths} weaknesses={report.weaknesses} opportunities={report.opportunities} threats={report.threats} />
        <SWOTSection strengths={report.strengths} weaknesses={report.weaknesses} opportunities={report.opportunities} threats={report.threats} />
        <CompetitorTable competitors={competitor_analysis.competitors} />
        {report.competitor_comparison && <CompetitorComparisonSection data={report.competitor_comparison} />}
        <GTMChannelsChart channels={gtm_strategy.channels} />
        <GTMSection channels={gtm_strategy.channels} launchStrategy={gtm_strategy.launch_strategy} acquisitionStrategy={gtm_strategy.acquisition_strategy} pricingRecommendation={gtm_strategy.pricing_recommendation} />
        {report.gtm_breakdown && <GTMBreakdown data={report.gtm_breakdown} />}
        <AdditionalAnalysisSection additionalAnalysis={report.additional_analysis ?? {}} />
        {report.risks_detailed && <RisksDetailed data={report.risks_detailed} />}
        {report.financial_considerations && <FinancialConsiderations data={report.financial_considerations} />}
        {report.technical_considerations && <TechnicalConsiderations data={report.technical_considerations} />}
        {report.final_recommendations && <FinalRecommendations data={report.final_recommendations} />}
        {report.investor_readiness && <InvestorReadinessScore data={report.investor_readiness} />}
        <VerdictCard verdict={report.verdict} />
      </div>
    </main>
  );
}
