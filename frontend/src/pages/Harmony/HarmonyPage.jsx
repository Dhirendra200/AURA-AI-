import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import useHarmony from "../../features/harmony/hooks/useHarmony";
import { Scale, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

const HarmonyPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { loading, harmony, createHarmonyReport, error } = useHarmony();

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-8 pb-12">
        
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-serif text-gray-900">
              Room Harmony Evaluation
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Evaluate spatial balance, lighting, ventilation, and Vastu alignment.
            </p>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => createHarmonyReport(roomId)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] disabled:opacity-50"
          >
            <Sparkles size={18} />
            {loading ? "Analyzing Harmony..." : "Calculate Harmony Score"}
          </button>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {!harmony ? (
          <div className="rounded-3xl border border-dashed border-[#EBE4D8] bg-white p-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#556B42]/10 text-[#556B42]">
              <Scale size={32} />
            </div>
            <h2 className="text-xl font-serif text-gray-900">No Harmony Report Yet</h2>
            <p className="mt-1 text-sm text-gray-500">
              Click the button above to calculate the room's overall harmony score.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Overall Score Card */}
            <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Overall Harmony Score</h3>
                <p className="mt-2 text-5xl font-serif text-[#556B42]">
                  {harmony.overallScore}%
                </p>
              </div>
              <button
                onClick={() => navigate(`/rooms/${roomId}/report`)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EBE4D8] bg-gray-50 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Proceed to Smart Report
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Breakdown Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              {harmony.scores &&
                Object.entries(harmony.scores).map(([key, value]) => (
                  <div key={key} className="rounded-2xl border border-[#EBE4D8] bg-white p-6 shadow-sm flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span className="rounded-xl bg-[#556B42]/10 px-3 py-1 text-sm font-semibold text-[#556B42]">
                      {value}/100
                    </span>
                  </div>
                ))}
            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default HarmonyPage;