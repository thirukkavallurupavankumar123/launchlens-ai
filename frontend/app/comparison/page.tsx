"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { fetchReports, compareReports } from "@/services/api";

interface ReportSummary {
  id: string;
  idea: string;
  industry: string;
  startup_type: string;
  overall_score: number;
  created_at: string;
}

interface ComparisonResult {
  report_a: Record<string, unknown>;
  report_b: Record<string, unknown>;
  comparison: {
    score_a: number;
    score_b: number;
    score_diff: number;
    winner: string;
    market_a: string;
    market_b: string;
    investor_readiness_a: number;
    investor_readiness_b: number;
  };
}

function scoreBar(score: number) {
  const pct = (score / 10) * 100;
  const color = score >= 8 ? "bg-green-500" : score >= 6 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-sm font-bold w-8 text-right">{score}</span>
    </div>
  );
}

export default function ComparisonPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();

  const [reports, setReports] = useState<ReportSummary[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [comparing, setComparing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !token) { router.push("/login"); return; }
    fetchReports(token)
      .then((d) => setReports(d.reports))
      .catch(() => setError("Failed to load reports"))
      .finally(() => setLoading(false));
  }, [isAuthenticated, token, router]);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  };

  const runComparison = async () => {
    if (selected.length !== 2 || !token) return;
    setComparing(true);
    setError("");
    try {
      const data = await compareReports(selected as [string, string], token);
      setResult(data);
    } catch {
      setError("Comparison failed");
    } finally {
      setComparing(false);
    }
  };

  if (loading) {
    return (
      <main className="max-w-5xl mx-auto p-8 space-y-4">
        {[1,2,3].map(i => <div key={i} className="bg-white rounded-xl border p-6 animate-pulse h-16" />)}
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-6 sm:p-8 space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Startup Comparison</h1>
        <p className="text-sm text-gray-500 mt-1">Select 2 saved reports to compare side-by-side</p>
      </div>

      {error && <div className="bg-red-50 border border-red-200 p-4 rounded-lg text-sm text-red-700">{error}</div>}

      {reports.length < 2 ? (
        <div className="text-center py-16 space-y-3">
          <div className="text-4xl">📊</div>
          <p className="text-gray-500">You need at least 2 saved reports to compare.</p>
          <Link href="/" className="text-sm font-semibold text-gray-900 hover:underline">Run an analysis →</Link>
        </div>
      ) : (
        <>
          {/* Report selection list */}
          <div className="space-y-3">
            {reports.map((r) => {
              const isSelected = selected.includes(r.id);
              const isDisabled = !isSelected && selected.length === 2;
              return (
                <button
                  key={r.id}
                  onClick={() => toggleSelect(r.id)}
                  disabled={isDisabled}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    isSelected ? "border-gray-900 bg-gray-50" : isDisabled ? "border-gray-100 opacity-40" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{r.idea}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{r.startup_type} · {r.industry}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-gray-700">{r.overall_score}/10</span>
                      {isSelected && (
                        <span className="w-5 h-5 rounded-full bg-gray-900 text-white text-xs flex items-center justify-center">
                          {selected.indexOf(r.id) + 1}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={runComparison}
            disabled={selected.length !== 2 || comparing}
            className="w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-gray-700 disabled:opacity-40 transition-colors"
          >
            {comparing ? "Comparing…" : selected.length === 2 ? "Compare Selected Reports" : `Select ${2 - selected.length} more`}
          </button>
        </>
      )}

      {/* Comparison result */}
      {result && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Comparison Results</h2>

          {/* Winner banner */}
          <div className="bg-gray-900 text-white rounded-xl p-5 text-center">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Winner</p>
            <p className="text-xl font-bold">{result.comparison.winner}</p>
            <p className="text-sm text-gray-400 mt-1">
              Score difference: {Math.abs(result.comparison.score_diff)} points
            </p>
          </div>

          {/* Side-by-side metrics */}
          <div className="grid grid-cols-2 gap-4">
            {([
              ["report_a", result.report_a, result.comparison.score_a, result.comparison.market_a, result.comparison.investor_readiness_a],
              ["report_b", result.report_b, result.comparison.score_b, result.comparison.market_b, result.comparison.investor_readiness_b],
            ] as const).map(([key, doc, score, market, ir]) => (
              <div key={key as string} className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
                <h3 className="font-bold text-gray-900 text-sm truncate">
                  {(doc as Record<string, unknown>).idea as string}
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Overall Score</p>
                    {scoreBar(score as number)}
                  </div>
                  {ir != null && (
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Investor Readiness</p>
                      {scoreBar(ir as number)}
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-gray-500">Market Size</p>
                    <p className="text-sm font-medium text-gray-800">{market as string}</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-gray-500 uppercase">Top Strengths</p>
                  <ul className="space-y-0.5">
                    {((doc as Record<string, unknown>).report as Record<string, unknown[]>)?.strengths?.slice(0, 3).map((s, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-1"><span className="text-green-500">✓</span>{String(s)}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-gray-500 uppercase">Key Risks</p>
                  <ul className="space-y-0.5">
                    {((doc as Record<string, unknown>).report as Record<string, unknown[]>)?.risks?.slice(0, 2).map((r, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-1"><span className="text-red-500">!</span>{String(r)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </main>
  );
}
