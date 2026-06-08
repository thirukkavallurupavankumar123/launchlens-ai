import { ExecutiveSummaryExpandedData } from "@/types/report";

interface Props {
  data: ExecutiveSummaryExpandedData;
}

const subsections: { key: keyof ExecutiveSummaryExpandedData; label: string; color: string }[] = [
  { key: "problem_statement",     label: "Problem Statement",   color: "border-red-400" },
  { key: "solution_overview",     label: "Solution Overview",   color: "border-green-400" },
  { key: "market_opportunity",    label: "Market Opportunity",  color: "border-blue-400" },
  { key: "business_model_summary",label: "Business Model",      color: "border-purple-400" },
  { key: "competitive_edge",      label: "Competitive Edge",    color: "border-orange-400" },
  { key: "investment_thesis",     label: "Investment Thesis",   color: "border-indigo-400" },
];

export default function ExecutiveSummaryExpanded({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">

      <div className="flex items-center gap-3">
        <span className="bg-gray-800 text-white text-xs font-semibold px-2 py-1 rounded">
          EXECUTIVE BRIEF
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Executive Summary</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {subsections.map(({ key, label, color }) => (
          <div key={key} className={`border-l-4 ${color} pl-4 space-y-1`}>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {label}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{data[key]}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
