"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { fetchReports, deleteReport } from "@/services/api";

interface ReportSummary {
  id: string;
  idea: string;
  industry: string;
  target_market: string;
  budget: string;
  startup_type: string;
  overall_score: number;
  verdict: string;
  created_at: string;
}

function scoreColor(score: number) {
  if (score >= 8) return "bg-green-100 text-green-700";
  if (score >= 6) return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
}

export default function HistoryPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();
  const [reports, setReports] = useState<ReportSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !token) {
      router.push("/login");
      return;
    }
    fetchReports(token)
      .then((data) => setReports(data.reports))
      .catch(() => setError("Failed to load reports"))
      .finally(() => setLoading(false));
  }, [isAuthenticated, token, router]);

  const handleDelete = async (id: string) => {
    if (!token || !confirm("Delete this report?")) return;
    setDeleting(id);
    try {
      await deleteReport(id, token);
      setReports((prev) => prev.filter((r) => r.id !== id));
    } catch {
      alert("Failed to delete report");
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <main className="max-w-5xl mx-auto p-8">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-1/3 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-6 sm:p-8 space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Report History</h1>
          <p className="text-sm text-gray-500 mt-1">{reports.length} saved analyses</p>
        </div>
        <Link
          href="/"
          className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          + New Analysis
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {reports.length === 0 && !error && (
        <div className="text-center py-20 space-y-3">
          <div className="text-5xl">📋</div>
          <p className="text-gray-500">No saved reports yet.</p>
          <Link href="/" className="text-sm font-semibold text-gray-900 hover:underline">
            Run your first analysis →
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {reports.map((r) => (
          <div
            key={r.id}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:border-gray-300 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-semibold text-gray-900 truncate">{r.idea}</h2>
                  <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full flex-shrink-0">
                    {r.startup_type || r.industry}
                  </span>
                  {r.overall_score != null && (
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${scoreColor(r.overall_score)}`}>
                      {r.overall_score}/10
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{r.verdict}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {r.industry} · {r.target_market} · {r.budget}
                  {r.created_at && (
                    <> · {new Date(r.created_at).toLocaleDateString()}</>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link
                  href={`/history/${r.id}`}
                  className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  View
                </Link>
                <button
                  onClick={() => handleDelete(r.id)}
                  disabled={deleting === r.id}
                  className="px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 disabled:opacity-50"
                >
                  {deleting === r.id ? "…" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}
