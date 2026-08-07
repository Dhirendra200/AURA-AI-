import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import useReport from "../../features/report/hooks/useReport";
import { FileText, Sparkles, Award } from "lucide-react";

const ReportPage = () => {
  const { roomId } = useParams();
  const { loading, report, createReport } = useReport();

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl space-y-8 pb-12">

        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-serif text-gray-900">
              Smart Report & Vastu Audit
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Comprehensive AI-generated insights, harmony evaluations, and item recommendations.
            </p>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => createReport(roomId)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] disabled:opacity-50"
          >
            <Sparkles size={18} />
            {loading ? "Generating..." : "Generate Report"}
          </button>
        </div>

        {!report ? (
          <div className="rounded-3xl border border-dashed border-[#EBE4D8] bg-white p-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#556B42]/10 text-[#556B42]">
              <FileText size={32} />
            </div>
            <h2 className="text-xl font-serif text-gray-900">No Report Generated Yet</h2>
            <p className="mt-1 text-sm text-gray-500">
              Click the button above to analyze this room's AI and Vastu compliance score.
            </p>
          </div>
        ) : (
          <div className="space-y-6">

            {/* Summary Card */}
            <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm space-y-4">
              <h2 className="text-xl font-serif text-gray-900 flex items-center gap-2">
                <Sparkles size={20} className="text-[#556B42]" />
                Executive Summary
              </h2>
              <p className="text-sm leading-relaxed text-gray-600">
                {report.summary}
              </p>
            </div>

            {/* Scores & Metrics Grid */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm flex items-center gap-6">
                <div className="rounded-2xl bg-[#556B42]/10 p-4 text-[#556B42]">
                  <Award size={32} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Harmony Score</h3>
                  <p className="mt-1 text-4xl font-serif text-[#556B42]">
                    {report.overallScore ?? report.harmonyScore}%
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm flex items-center gap-6">
                <div className="rounded-2xl bg-[#556B42]/10 p-4 text-[#556B42]">
                  <FileText size={32} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Room Classification</h3>
                  <p className="mt-1 text-xl font-serif text-gray-900 capitalize">
                    {report.roomType ?? "Standard Room"}
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default ReportPage;