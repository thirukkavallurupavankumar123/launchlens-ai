"use client";
import { useRef, useEffect } from "react";

type StartupFormProps = {
  idea: string;
  industry: string;
  targetMarket: string;
  budget: string;
  setIdea: (value: string) => void;
  setIndustry: (value: string) => void;
  setTargetMarket: (value: string) => void;
  setBudget: (value: string) => void;
  onAnalyze: () => void;
  loading: boolean;
};

const MIN = 50;
const MAX = 200;

export default function StartupForm({
  idea,
  industry,
  targetMarket,
  budget,
  setIdea,
  setIndustry,
  setTargetMarket,
  setBudget,
  onAnalyze,
  loading,
}: StartupFormProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.max(96, el.scrollHeight) + "px";
    }
  }, [idea]);

  const len = idea.length;
  const ideaOk = len >= MIN && len <= MAX;
  const canSubmit = ideaOk && industry.trim() && targetMarket.trim() && budget.trim() && !loading;

  const meterPct = Math.min(100, (len / MAX) * 100);
  const barColor = len < MIN ? "#f59e0b" : len > MAX ? "#ef4444" : "#6366f1";
  const counterColor =
    len === 0 ? "text-gray-400"
    : len < MIN ? "text-amber-500"
    : len > MAX ? "text-red-500"
    : "text-indigo-500";

  const fieldClass =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm " +
    "placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 " +
    "focus:border-indigo-500 transition-all duration-200";

  const labelClass = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6">

      {/* Header */}
      <div className="pb-1 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900">Your Startup Details</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Fill in the fields below and we'll generate a full VC-grade intelligence report
        </p>
      </div>

      <div className="space-y-5">

        {/* Idea — auto-grow textarea with 50-200 char limit */}
        <div>
          <label className={labelClass}>
            Startup Idea <span className="text-indigo-500 normal-case font-normal">(50–200 characters)</span>
          </label>
          <div className="relative">
            <textarea
              ref={textareaRef}
              suppressHydrationWarning
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Describe your startup idea — the problem it solves, who it serves, and how it works. Be specific: the more detail you provide, the sharper the analysis."
              className={`w-full bg-white border rounded-xl px-4 py-3 text-gray-900 text-sm placeholder:text-gray-400 resize-none overflow-hidden transition-all duration-200 focus:outline-none focus:ring-2 pb-7 ${
                len > MAX
                  ? "border-red-400 focus:ring-red-400/20 focus:border-red-400"
                  : "border-gray-300 focus:ring-indigo-500/30 focus:border-indigo-500"
              }`}
              rows={3}
            />
            {/* Char counter */}
            <span className={`absolute bottom-2 right-3 text-[11px] font-mono transition-colors select-none ${counterColor}`}>
              {len}/{MAX}
            </span>
          </div>

          {/* Progress bar */}
          <div className="mt-1.5 h-[3px] bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${meterPct}%`, backgroundColor: barColor }}
            />
          </div>

          {len > 0 && len < MIN && (
            <p className="text-xs text-amber-600 mt-1">
              {MIN - len} more characters needed
            </p>
          )}
          {len > MAX && (
            <p className="text-xs text-red-500 mt-1">
              {len - MAX} characters over the limit — please shorten your description
            </p>
          )}
        </div>

        {/* Industry + Target Market */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Industry</label>
            <input
              suppressHydrationWarning
              type="text"
              placeholder="e.g. Mental Health Tech"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Target Market</label>
            <input
              suppressHydrationWarning
              type="text"
              placeholder="e.g. Millennials with anxiety"
              value={targetMarket}
              onChange={(e) => setTargetMarket(e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className={labelClass}>Budget</label>
          <input
            suppressHydrationWarning
            type="text"
            placeholder="e.g. $50,000 seed capital"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={fieldClass}
          />
        </div>

        {/* Submit button */}
        <button
          suppressHydrationWarning
          onClick={onAnalyze}
          disabled={!canSubmit}
          className={`relative w-full overflow-hidden rounded-xl py-3.5 text-sm font-semibold transition-all duration-300 group ${
            canSubmit
              ? "cursor-pointer hover:shadow-md hover:shadow-indigo-200"
              : "opacity-40 cursor-not-allowed"
          }`}
          style={{
            background: canSubmit
              ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
              : "#e5e7eb",
            color: canSubmit ? "#fff" : "#9ca3af",
          }}
        >
          {/* Shimmer on hover */}
          {canSubmit && (
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
          )}
          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating report…
              </>
            ) : (
              <>
                Generate Intelligence Report
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </>
            )}
          </span>
        </button>

      </div>
    </div>
  );
}
