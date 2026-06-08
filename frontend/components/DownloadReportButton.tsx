"use client";
import { useState } from "react";
import { StartupResponse } from "@/types/api";

interface Props {
  data: StartupResponse;
  idea?: string;
  industry?: string;
}

export default function DownloadReportButton({ data, idea }: Props) {
  const [generating, setGenerating] = useState(false);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const [{ pdf }, React, { default: ReportPDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("react"),
        import("@/components/ReportPDF"),
      ]);
      const element = React.createElement(ReportPDF, { data });
      // pdf() expects DocumentProps element; cast required when using dynamic import
      const blob = await pdf(element as Parameters<typeof pdf>[0]).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const slug = (idea ?? data.report.startup_overview ?? "report")
        .slice(0, 30)
        .replace(/\s+/g, "-")
        .toLowerCase();
      a.download = `startup-report-${slug}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("PDF generation failed. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={generating}
      className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-semibold hover:bg-gray-700 disabled:opacity-50 transition-colors"
    >
      {generating ? (
        <>
          <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Generating PDF…
        </>
      ) : (
        <>⬇ Download PDF</>
      )}
    </button>
  );
}
