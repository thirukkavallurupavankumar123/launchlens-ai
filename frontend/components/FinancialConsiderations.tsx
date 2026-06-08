import { FinancialConsiderationsData } from "@/types/report";

interface Props {
  data: FinancialConsiderationsData;
}

export default function FinancialConsiderations({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-green-700 text-white text-xs font-semibold px-2 py-1 rounded">
          FINANCIALS
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Financial Considerations</h2>
      </div>

      {/* Key metrics row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Monthly Burn",     value: data.monthly_burn_estimate },
          { label: "Runway",           value: data.runway_analysis },
          { label: "Break-Even",       value: data.break_even_timeline },
          { label: "Funding Needed",   value: data.funding_requirements },
        ].map(({ label, value }) => (
          <div key={label} className="bg-green-50 border border-green-200 rounded-lg p-3 space-y-1">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">{label}</p>
            <p className="text-sm font-medium text-green-900 leading-snug">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Revenue Model</p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.revenue_model}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Pricing Strategy</p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.pricing_strategy}</p>
        </div>

        <div className="space-y-1 md:col-span-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Unit Economics</p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.unit_economics_estimate}</p>
        </div>

      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Key Financial Risks
        </p>
        <ul className="space-y-1">
          {data.key_financial_risks.map((r, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-red-500 mt-0.5 font-bold">⚠</span>{r}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
