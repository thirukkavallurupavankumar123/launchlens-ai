import { FinalRecommendationsData } from "@/types/report";

interface Props {
  data: FinalRecommendationsData;
}

const phases = [
  {
    key: "immediate_actions" as const,
    label: "Immediate Actions",
    range: "0 – 30 days",
    bg: "bg-red-50",
    border: "border-red-200",
    badge: "bg-red-600",
    dot: "text-red-500",
  },
  {
    key: "short_term_goals" as const,
    label: "Short-Term Goals",
    range: "30 – 90 days",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    badge: "bg-yellow-600",
    dot: "text-yellow-500",
  },
  {
    key: "medium_term_goals" as const,
    label: "Medium-Term Goals",
    range: "90 – 180 days",
    bg: "bg-green-50",
    border: "border-green-200",
    badge: "bg-green-600",
    dot: "text-green-500",
  },
];

export default function FinalRecommendations({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-gray-900 text-white text-xs font-semibold px-2 py-1 rounded">
          ACTION PLAN
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Final Recommendations</h2>
      </div>

      {/* Three-phase grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {phases.map(({ key, label, range, bg, border, badge, dot }) => (
          <div key={key} className={`rounded-lg border p-4 space-y-3 ${bg} ${border}`}>
            <div>
              <span className={`text-xs font-bold text-white px-2 py-0.5 rounded ${badge}`}>
                {label}
              </span>
              <p className="text-xs text-gray-400 mt-1">{range}</p>
            </div>
            <ul className="space-y-1">
              {data[key].map((item, i) => (
                <li key={i} className={`flex items-start gap-1.5 text-xs text-gray-700 ${dot}`}>
                  <span className="mt-0.5 font-bold flex-shrink-0">→</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Critical Success Factors
          </p>
          <ul className="space-y-1">
            {data.critical_success_factors.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500 mt-0.5 font-bold">★</span>{f}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Pivot Indicators
          </p>
          <ul className="space-y-1">
            {data.pivot_indicators.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-orange-500 mt-0.5">↺</span>{p}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
