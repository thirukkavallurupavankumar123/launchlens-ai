import { StartupResponse } from "@/types/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function authHeaders(token?: string | null): HeadersInit {
  const h: HeadersInit = { "Content-Type": "application/json" };
  if (token) h["Authorization"] = `Bearer ${token}`;
  return h;
}

export async function analyzeStartup(
  data: {
    idea: string;
    industry: string;
    target_market: string;
    budget: string;
    approved_tasks?: string[];
  },
  token?: string | null
): Promise<StartupResponse> {
  const res = await fetch(`${API_URL}/startup/analyze`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Analysis failed");
  }
  return res.json();
}

export async function planStartup(data: {
  idea: string;
  industry: string;
  target_market: string;
  budget: string;
}): Promise<{ startup_type: string; additional_tasks: string[] }> {
  const res = await fetch(`${API_URL}/startup/plan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Plan request failed");
  return res.json();
}

export async function fetchReports(token: string): Promise<{
  reports: Array<{
    id: string;
    idea: string;
    industry: string;
    target_market: string;
    budget: string;
    startup_type: string;
    overall_score: number;
    verdict: string;
    created_at: string;
  }>;
}> {
  const res = await fetch(`${API_URL}/reports/`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error("Failed to fetch reports");
  return res.json();
}

export async function fetchReportById(id: string, token: string) {
  const res = await fetch(`${API_URL}/reports/${id}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error("Report not found");
  return res.json();
}

export async function deleteReport(id: string, token: string) {
  const res = await fetch(`${API_URL}/reports/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error("Failed to delete report");
}

export async function compareReports(
  reportIds: [string, string],
  token: string
) {
  const res = await fetch(`${API_URL}/reports/compare`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ report_ids: reportIds }),
  });
  if (!res.ok) throw new Error("Comparison failed");
  return res.json();
}
