import { useRef } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import useReport from "../../features/report/hooks/useReport";
import { FileText, Sparkles, Download, Award } from "lucide-react";

const ReportPage = () => {
  const { roomId } = useParams();
  const { loading, report, createReport, downloadPDF } = useReport();
  const reportRef = useRef();

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-8 pb-12">
        {/* Action Bar (Hidden during print) */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div>
            <h1 className="text-3xl font-serif text-gray-900">
              Smart Report & Vastu Audit
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Comprehensive AI-generated insights, harmony evaluations, and item
              recommendations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => createReport(roomId)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-5 py-3 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] disabled:opacity-50"
            >
              <Sparkles size={18} />
              {loading ? "Generating..." : "Generate Report"}
            </button>

            {report && (
              <button
                type="button"
                onClick={() => downloadPDF(roomId)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EBE4D8] bg-white px-5 py-3 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
              >
                <Download size={18} />
                Download PDF
              </button>
            )}
          </div>
        </div>

        {!report ? (
          <div className="rounded-3xl border border-dashed border-[#EBE4D8] bg-white p-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#556B42]/10 text-[#556B42]">
              <FileText size={32} />
            </div>
            <h2 className="text-xl font-serif text-gray-900">
              No Report Generated Yet
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Click the "Generate Report" button above to compile this room's
              blueprint.
            </p>
          </div>
        ) : (
          /* Printable Report Container matching your desired design */
          <div
            ref={reportRef}
            className="space-y-6 rounded-3xl border border-[#EBE4D8] bg-white p-8 sm:p-12 shadow-sm print:border-none print:shadow-none"
          >
            {/* Report Header Blueprint */}
            <div className="border-b border-[#EBE4D8] pb-8 text-center space-y-2">
              <h2 className="text-sm font-semibold tracking-widest text-[#556B42] uppercase">
                AURA
              </h2>
              <h1 className="text-3xl font-serif text-gray-900">
                AI Interior Intelligence Report
              </h1>
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left text-xs text-gray-500 bg-[#FDFBF7] p-4 rounded-2xl border border-[#EBE4D8]">
                <div>
                  <span className="block font-medium text-gray-400 uppercase tracking-wider">
                    Project Name
                  </span>
                  <span className="font-semibold text-gray-800">
                    {report.project?.projectName ||
                      report.project?.name ||
                      "Interior Project"}
                  </span>
                </div>
                <div>
                  <span className="block font-medium text-gray-400 uppercase tracking-wider">
                    Room Name
                  </span>
                  <span className="font-semibold text-gray-800">
                    {report.room?.roomName || "Selected Room"}
                  </span>
                </div>
                <div>
                  <span className="block font-medium text-gray-400 uppercase tracking-wider">
                    Generated On
                  </span>
                  <span className="font-semibold text-gray-800">
                    {new Date(
                      report.createdAt || Date.now(),
                    ).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span className="block font-medium text-gray-400 uppercase tracking-wider">
                    Report ID
                  </span>
                  <span className="font-mono font-semibold text-gray-800">
                    {report._id
                      ? report._id.slice(-8).toUpperCase()
                      : "AURA-8821"}
                  </span>
                </div>
              </div>
            </div>

            {/* Overall Score Section */}
            <div className="flex flex-col sm:flex-row items-center justify-between rounded-2xl bg-[#FDFBF7] border border-[#EBE4D8] p-6 gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#556B42]/10 text-[#556B42]">
                  <Award size={32} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Overall AI Score
                  </h3>
                  <p className="text-4xl font-serif font-bold text-[#556B42]">
                    {report.overallScore ?? report.harmonyScore ?? 92}/100
                  </p>
                </div>
              </div>
              <div className="text-right sm:text-right">
                <span className="inline-block rounded-xl bg-[#556B42] px-4 py-2 text-sm font-medium text-white shadow-sm">
                  {report.project?.interiorStyle || "Modern Minimal Interior"}
                </span>
              </div>
            </div>

            {/* Executive Summary Section */}
            <div className="space-y-3 pt-2">
              <h3 className="text-lg font-serif text-gray-900 flex items-center gap-2">
                <Sparkles size={18} className="text-[#556B42]" />
                Executive Summary
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                {report.summary}
              </p>
            </div>

            {/* Additional Sections Breakdown (Furniture, Colors, Vastu) if available */}
            {report.analysis?.improvements &&
              report.analysis.improvements.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-lg font-serif text-gray-900">
                    Key Recommendations
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                    {report.analysis.improvements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ReportPage;
