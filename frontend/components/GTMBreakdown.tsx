import { GTMBreakdownData } from "@/types/report";

interface Props {
  data: GTMBreakdownData;
}

const phases = [
  { key: "phase1_launch" as const, label: "Phase 1 — Launch",  range: "0 – 30 days",   color: "bg-blue-600",   dot: "bg-blue-600" },
  { key: "phase2_growth" as const, label: "Phase 2 — Growth",  range: "30 – 90 days",  color: "bg-indigo-600", dot: "bg-indigo-600" },
  { key: "phase3_scale"  as const, label: "Phase 3 — Scale",   range: "90 – 180 days", color: "bg-purple-600", dot: "bg-purple-600" },
];

export default function GTMBreakdown({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded">
          GTM EXECUTION
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Go-To-Market Breakdown</h2>
      </div>

      {/* Phased timeline */}
      <div className="space-y-4">
        {phases.map(({ key, label, range, color }) => (
          <div key={key} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`w-3 h-3 rounded-full mt-1 ${color}`} />
              <div className="w-0.5 flex-1 bg-gray-200 mt-1" />
            </div>
            <div className="pb-4 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-bold text-white px-2 py-0.5 rounded ${color}`}>
                  {label}
                </span>
                <span className="text-xs text-gray-400">{range}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{data[key]}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Channel Priorities (Ranked)
          </p>
          <ol className="space-y-1">
            {data.channel_priorities.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="w-5 h-5 rounded bg-indigo-100 text-indigo-700 text-xs flex items-center justify-center font-bold flex-shrink-0">
                  {i + 1}
                </span>
                {c}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Key KPIs to Track
          </p>
          <ul className="space-y-1">
            {data.key_kpis.map((k, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-indigo-500 mt-0.5">◉</span>{k}
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 space-y-1">
        <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wide">
          Budget Guidance
        </p>
        <p className="text-sm text-indigo-800 leading-relaxed">{data.budget_guidance}</p>
      </div>

    </div>
  );
}
