import { TechnicalConsiderationsData } from "@/types/report";

interface Props {
  data: TechnicalConsiderationsData;
}

export default function TechnicalConsiderations({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-slate-700 text-white text-xs font-semibold px-2 py-1 rounded">
          ENGINEERING
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Technical Considerations</h2>
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Dev Timeline</p>
          <p className="text-sm font-medium text-slate-800">{data.development_timeline_estimate}</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Team Requirements</p>
          <p className="text-sm font-medium text-slate-800">{data.technical_team_requirements}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Recommended Tech Stack
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.recommended_tech_stack}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Build vs Buy
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.build_vs_buy_recommendations}</p>
        </div>

        <div className="space-y-1 md:col-span-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Scalability Approach
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.scalability_approach}</p>
        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            MVP Feature Scope
          </p>
          <ul className="space-y-1">
            {data.mvp_feature_scope.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="w-5 h-5 rounded bg-slate-100 text-slate-700 text-xs flex items-center justify-center font-bold flex-shrink-0">
                  {i + 1}
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Technical Risks
          </p>
          <ul className="space-y-1">
            {data.key_technical_risks.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-orange-500 mt-0.5">⚠</span>{r}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
