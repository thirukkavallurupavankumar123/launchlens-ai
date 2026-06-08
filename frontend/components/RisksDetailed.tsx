import { RisksDetailedData } from "@/types/report";

interface Props {
  data: RisksDetailedData;
}

const riskLevel: Record<string, string> = {
  Low:      "bg-green-100 text-green-700 border-green-300",
  Medium:   "bg-yellow-100 text-yellow-700 border-yellow-300",
  High:     "bg-orange-100 text-orange-700 border-orange-300",
  Critical: "bg-red-100 text-red-700 border-red-300",
};

const categories = [
  { key: "business_risks"   as const, label: "Business Risks",   icon: "🏢" },
  { key: "market_risks"     as const, label: "Market Risks",     icon: "📊" },
  { key: "technical_risks"  as const, label: "Technical Risks",  icon: "⚙️" },
  { key: "execution_risks"  as const, label: "Execution Risks",  icon: "🎯" },
];

export default function RisksDetailed({ data }: Props) {
  const levelClass = riskLevel[data.overall_risk_level] ?? riskLevel.Medium;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
            RISK ASSESSMENT
          </span>
          <h2 className="text-2xl font-bold text-gray-800">Risks — Detailed</h2>
        </div>
        <span className={`text-sm font-bold px-3 py-1 rounded-full border ${levelClass}`}>
          {data.overall_risk_level} Risk
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {categories.map(({ key, label, icon }) => (
          <div key={key} className="space-y-2">
            <p className="text-sm font-semibold text-gray-700">
              {icon} {label}
            </p>
            <ul className="space-y-2">
              {data[key].map((r, i) => (
                <li key={i} className="bg-red-50 rounded-lg px-3 py-2 text-xs text-gray-700 leading-relaxed border border-red-100">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Top Risk Mitigations
        </p>
        <ol className="space-y-1">
          {data.top_risk_mitigations.map((m, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="w-5 h-5 rounded bg-green-100 text-green-700 text-xs flex items-center justify-center font-bold flex-shrink-0">
                {i + 1}
              </span>
              {m}
            </li>
          ))}
        </ol>
      </div>

    </div>
  );
}
