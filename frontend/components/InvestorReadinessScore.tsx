import { InvestorReadinessData } from "@/types/report";

interface Props {
  data: InvestorReadinessData;
}

function scoreColor(score: number) {
  if (score >= 8) return "text-green-600 bg-green-50 border-green-200";
  if (score >= 6) return "text-yellow-600 bg-yellow-50 border-yellow-200";
  return "text-red-600 bg-red-50 border-red-200";
}

function barColor(score: number) {
  if (score >= 8) return "bg-green-500";
  if (score >= 6) return "bg-yellow-500";
  return "bg-red-500";
}

const dimensions = [
  { key: "market_attractiveness_score"   as const, label: "Market Attractiveness" },
  { key: "product_differentiation_score" as const, label: "Product Differentiation" },
  { key: "execution_capability_score"    as const, label: "Execution Capability" },
  { key: "financial_viability_score"     as const, label: "Financial Viability" },
  { key: "scalability_potential_score"   as const, label: "Scalability Potential" },
];

export default function InvestorReadinessScore({ data }: Props) {
  const overallColor = scoreColor(data.overall_score);
  const pct = (data.overall_score / 10) * 100;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-violet-700 text-white text-xs font-semibold px-2 py-1 rounded">
          INVESTOR READINESS
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Investor Readiness Score</h2>
      </div>

      {/* Overall score hero */}
      <div className={`rounded-xl border p-5 flex items-center gap-6 ${overallColor}`}>
        <div className="text-center">
          <p className="text-5xl font-black">{data.overall_score.toFixed(1)}</p>
          <p className="text-xs font-semibold uppercase tracking-wide opacity-70">/ 10</p>
        </div>
        <div className="flex-1 space-y-2">
          {/* overall bar */}
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${barColor(data.overall_score)}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-sm leading-relaxed">{data.investor_readiness_summary}</p>
        </div>
      </div>

      {/* Dimension breakdown */}
      <div className="space-y-3">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Score Breakdown
        </p>
        {dimensions.map(({ key, label }) => {
          const s = data[key];
          return (
            <div key={key} className="flex items-center gap-3">
              <p className="text-sm text-gray-600 w-48 flex-shrink-0">{label}</p>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${barColor(s)}`}
                  style={{ width: `${(s / 10) * 100}%` }}
                />
              </div>
              <span className={`text-xs font-bold px-2 py-0.5 rounded border ml-1 ${scoreColor(s)}`}>
                {s.toFixed(1)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            What Investors Will Like
          </p>
          <ul className="space-y-1">
            {data.investor_strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500 mt-0.5 font-bold">✓</span>{s}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Gaps to Close Before Fundraising
          </p>
          <ul className="space-y-1">
            {data.gaps_to_address_before_raise.map((g, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-red-500 mt-0.5 font-bold">✗</span>{g}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
