import { CompetitorComparisonData } from "@/types/report";

interface Props {
  data: CompetitorComparisonData;
}

export default function CompetitorComparisonSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">
          COMPETITIVE INTEL
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Competitor Analysis</h2>
      </div>

      {/* Positioning banner */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 space-y-1">
        <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide">
          Recommended Market Position
        </p>
        <p className="text-sm font-semibold text-orange-800">
          &ldquo;{data.recommended_positioning}&rdquo;
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Competitive Positioning
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.competitive_positioning}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Differentiation Strategy
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.differentiation_strategy}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Competitive Moat
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.competitive_moat}</p>
        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Market Gaps to Capture
          </p>
          <ul className="space-y-1">
            {data.market_gaps.map((g, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500 mt-0.5 font-bold">+</span>{g}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Competitive Threats to Watch
          </p>
          <ul className="space-y-1">
            {data.competitive_threats.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-red-500 mt-0.5 font-bold">!</span>{t}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
