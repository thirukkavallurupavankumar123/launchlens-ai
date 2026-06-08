import { MarketOpportunitiesData } from "@/types/report";

interface Props {
  data: MarketOpportunitiesData;
}

export default function MarketOpportunitiesSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-emerald-600 text-white text-xs font-semibold px-2 py-1 rounded">
          MARKET SIZING
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Market Opportunities</h2>
      </div>

      {/* TAM / SAM / SOM */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "TAM", sublabel: "Total Addressable", value: data.tam_estimate, color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
          { label: "SAM", sublabel: "Serviceable Addressable", value: data.sam_estimate, color: "bg-blue-50 border-blue-200 text-blue-700" },
          { label: "SOM", sublabel: "Obtainable (Yr 1-3)", value: data.som_estimate, color: "bg-purple-50 border-purple-200 text-purple-700" },
        ].map(({ label, sublabel, value, color }) => (
          <div key={label} className={`rounded-lg border p-4 space-y-1 ${color}`}>
            <p className="text-2xl font-black">{label}</p>
            <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{sublabel}</p>
            <p className="text-sm leading-snug font-medium">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Key Growth Drivers
          </p>
          <ul className="space-y-1">
            {data.key_growth_drivers.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-emerald-500 mt-0.5">▲</span>{d}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Target Customer Segments
          </p>
          <ul className="space-y-1">
            {data.target_customer_segments.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-blue-500 mt-0.5">●</span>{s}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Market Timing Assessment
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.market_timing_assessment}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Untapped Opportunities
          </p>
          <ul className="space-y-1">
            {data.untapped_opportunities.map((o, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-purple-500 mt-0.5">◆</span>{o}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
