import { StartupOverviewExpandedData } from "@/types/report";

interface Props {
  data: StartupOverviewExpandedData;
}

export default function StartupOverviewExpanded({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      <div className="flex items-center gap-3">
        <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded">
          STARTUP PROFILE
        </span>
        <h2 className="text-2xl font-bold text-gray-800">Startup Overview</h2>
      </div>

      {/* UVP banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-1">
          Unique Value Proposition
        </p>
        <p className="text-base font-semibold text-blue-800">
          &ldquo;{data.unique_value_proposition}&rdquo;
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">The Problem</p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.problem_in_depth}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">The Solution</p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.solution_detail}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Business Model</p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.business_model}</p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Target Customer Profile
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{data.target_customer_profile}</p>
        </div>

      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Core Product Features
        </p>
        <ul className="grid md:grid-cols-2 gap-2">
          {data.core_product_features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold flex-shrink-0">
                {i + 1}
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
