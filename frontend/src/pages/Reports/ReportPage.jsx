import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardLayout";
import useReport from "../../features/report/hooks/useReport";
import useRooms from "../../features/room/hooks/useRooms";
import { FileText, Sparkles, Download, Award, Plus, FolderKanban } from "lucide-react";
import api from "../../api/axios";

const ReportPage = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { rooms, fetchRooms } = useRooms();
  const [targetRoomId, setTargetRoomId] = useState(params.roomId || null);

  useEffect(() => {
    if (params.roomId) {
      setTargetRoomId(params.roomId);
    } else {
      const projId = params.id || params.projectId;
      if (projId) {
        fetchRooms(projId);
      } else {
        // Fallback resolve latest user project & room
        api.get("/projects")
          .then(async (res) => {
            const projects = res.data.projects || res.data || [];
            if (projects.length > 0) {
              const roomRes = await api.get(`/rooms/project/${projects[0]._id}`);
              const roomList = roomRes.data.rooms || roomRes.data || [];
              if (roomList.length > 0) {
                setTargetRoomId(roomList[0]._id);
              }
            }
          })
          .catch(() => {});
      }
    }
  }, [params.roomId, params.id, params.projectId, fetchRooms]);

  useEffect(() => {
    if (!targetRoomId && rooms && rooms.length > 0) {
      setTargetRoomId(rooms[0]._id);
    }
  }, [rooms, targetRoomId]);

  const { loading, report, createReport, downloadPDF } = useReport();
  const reportRef = useRef();

  const handleCreateReport = () => {
    const roomIdToUse = targetRoomId || (rooms && rooms.length > 0 ? rooms[0]._id : null);
    if (!roomIdToUse) {
      toast.error("No active room found. Please create a project and room first.");
      navigate("/projects/new");
      return;
    }
    createReport(roomIdToUse);
  };

  const handleDownloadPDF = () => {
    const roomIdToUse = targetRoomId || (rooms && rooms.length > 0 ? rooms[0]._id : null);
    if (roomIdToUse) {
      downloadPDF(roomIdToUse);
    } else {
      window.print();
    }
  };

  const currentRoomId = targetRoomId || (rooms && rooms.length > 0 ? rooms[0]._id : null);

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
              Comprehensive AI-generated insights, harmony evaluations, and item recommendations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={handleCreateReport}
              className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-5 py-3 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] disabled:opacity-50 cursor-pointer"
            >
              <Sparkles size={18} />
              {loading ? "Generating..." : "Generate Report"}
            </button>

            {report && (
              <button
                type="button"
                onClick={handleDownloadPDF}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EBE4D8] bg-white px-5 py-3 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 cursor-pointer"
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
              Click the "Generate Report" button above to compile this room's blueprint.
            </p>
          </div>
        ) : (
          /* Printable Report Container */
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

            {/* AI Improvised Space Transformation Section */}
            <div className="space-y-4 pt-4 border-t border-[#EBE4D8]">
              <div className="flex items-center gap-2">
                <span className="text-xl">🖼️</span>
                <h3 className="text-lg font-serif text-gray-900 font-semibold">
                  AI Improvised Space Transformation
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Original State */}
                <div className="rounded-2xl bg-[#FDFBF7] border border-[#EBE4D8] p-5 space-y-3">
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-gray-700 bg-gray-200 rounded-lg">
                    Original Uploaded State
                  </span>
                  {report.room?.images?.[0]?.url || report.analysis?.imageUrl ? (
                    <img
                      src={report.room?.images?.[0]?.url || report.analysis?.imageUrl}
                      alt="Original Room"
                      className="w-full h-48 object-cover rounded-xl border border-[#EBE4D8]"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-100 rounded-xl flex items-center justify-center text-xs text-gray-400">
                      Original Room Photo
                    </div>
                  )}
                  <ul className="text-xs text-gray-600 space-y-1 pl-4 list-disc">
                    <li>Current room baseline & structure</li>
                    <li>Evaluated for Vastu facing alignment</li>
                  </ul>
                </div>

                {/* Improvised Vision */}
                <div className="rounded-2xl bg-[#556B42]/5 border border-[#556B42]/30 p-5 space-y-3">
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-white bg-[#556B42] rounded-lg">
                    AI Improvised Vision (Vastu & Style)
                  </span>
                  {report.improvedImageUrl || report.analysis?.improvedImageUrl ? (
                    <img
                      src={report.improvedImageUrl || report.analysis?.improvedImageUrl}
                      alt="AI Improvised Vision"
                      className="w-full h-48 object-cover rounded-xl border border-[#556B42]/30"
                    />
                  ) : (
                    <div className="w-full h-48 bg-white rounded-xl border border-[#556B42]/20 p-4 flex flex-col justify-center space-y-2">
                      <div className="flex items-center gap-2 text-[#556B42] text-sm font-semibold">
                        <span>✨</span> Improvised Design Synthesis
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed italic">
                        "Improvised {report.project?.interiorStyle || 'Modern'} {report.room?.roomType || 'room'} featuring Vastu-aligned positioning, enhanced natural lighting balance, and harmonized color palette."
                      </p>
                    </div>
                  )}
                  <ul className="text-xs text-gray-700 space-y-1 pl-4 list-disc font-medium">
                    <li>Optimized space balance & flow</li>
                    <li>Enhanced Vastu orientation & color harmony</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Key Recommendations */}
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

            {/* Architectural Vastu Intelligence & Directional Grid Section */}
            <div className="space-y-6 pt-6 border-t border-[#EBE4D8]">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-serif text-gray-900 font-bold">
                  Vastu Intelligence & Directional Grid
                </h3>
                <span className="px-3 py-1 bg-[#556B42]/10 text-[#556B42] text-xs font-semibold rounded-full">
                  Zone Target: {report.room?.roomType || report.room?.name || "Kitchen"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Vastu Directional Grid */}
                <div className="rounded-2xl bg-[#FDFBF7] border border-[#EBE4D8] p-5 space-y-4">
                  <span className="text-xs font-bold tracking-wider text-gray-700 uppercase block">
                    VASTU DIRECTIONAL GRID
                  </span>
                  <div className="grid grid-cols-3 gap-2 h-44 text-center text-xs font-semibold">
                    <div className="bg-white border border-[#EBE4D8] rounded-xl p-2 flex flex-col items-center justify-center text-gray-800">
                      <span className="font-bold">NW</span>
                      <span className="text-[10px] text-gray-400 font-normal">Air Zone</span>
                    </div>
                    <div className="bg-white border border-[#EBE4D8] rounded-xl p-2 flex flex-col items-center justify-center text-gray-800">
                      <span className="font-bold">N</span>
                      <span className="text-[10px] text-gray-400 font-normal">Kuber</span>
                    </div>
                    <div className="bg-emerald-100 border border-emerald-300 rounded-xl p-2 flex flex-col items-center justify-center text-emerald-900 font-bold">
                      <span>NE</span>
                      <span className="text-[10px] text-emerald-700 font-normal">Ishan Water</span>
                    </div>
                    <div className="bg-white border border-[#EBE4D8] rounded-xl p-2 flex flex-col items-center justify-center text-gray-800">
                      <span className="font-bold">W</span>
                      <span className="text-[10px] text-gray-400 font-normal">Varun</span>
                    </div>
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-2 flex flex-col items-center justify-center text-rose-800">
                      <span className="font-bold">CTR</span>
                      <span className="text-[10px] text-rose-600 font-normal">Brahmasthan</span>
                    </div>
                    <div className="bg-emerald-100 border border-emerald-300 rounded-xl p-2 flex flex-col items-center justify-center text-emerald-900 font-bold">
                      <span>E</span>
                      <span className="text-[10px] text-emerald-700 font-normal">Solar Sun</span>
                    </div>
                    <div className="bg-white border border-[#EBE4D8] rounded-xl p-2 flex flex-col items-center justify-center text-gray-800">
                      <span className="font-bold">SW</span>
                      <span className="text-[10px] text-gray-400 font-normal">Earth</span>
                    </div>
                    <div className="bg-white border border-[#EBE4D8] rounded-xl p-2 flex flex-col items-center justify-center text-gray-800">
                      <span className="font-bold">S</span>
                      <span className="text-[10px] text-gray-400 font-normal">Yama</span>
                    </div>
                    <div className="bg-emerald-200 border border-emerald-400 rounded-xl p-2 flex flex-col items-center justify-center text-emerald-950 font-bold shadow-sm">
                      <span>SE</span>
                      <span className="text-[10px] text-emerald-800 font-normal">Agni Fire</span>
                    </div>
                  </div>
                </div>

                {/* Aspect / Status / Insight Table */}
                <div className="rounded-2xl bg-[#FDFBF7] border border-[#EBE4D8] p-5 space-y-3">
                  <div className="grid grid-cols-12 text-xs font-bold text-gray-700 pb-2 border-b border-[#EBE4D8]">
                    <span className="col-span-4">Aspect</span>
                    <span className="col-span-3 text-center">Status</span>
                    <span className="col-span-5">Insight</span>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-12 items-center">
                      <span className="col-span-4 font-semibold text-gray-800">Cooktop Zone</span>
                      <span className="col-span-3 text-center">
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold text-[11px]">Optimal</span>
                      </span>
                      <span className="col-span-5 text-gray-600 leading-snug">South-East Agni fire zone alignment.</span>
                    </div>
                    <div className="grid grid-cols-12 items-center">
                      <span className="col-span-4 font-semibold text-gray-800">Water Sink</span>
                      <span className="col-span-3 text-center">
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold text-[11px]">Optimal</span>
                      </span>
                      <span className="col-span-5 text-gray-600 leading-snug">North-East water corner separation.</span>
                    </div>
                    <div className="grid grid-cols-12 items-center">
                      <span className="col-span-4 font-semibold text-gray-800">Storage / Cabinets</span>
                      <span className="col-span-3 text-center">
                        <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded font-semibold text-[11px]">Good</span>
                      </span>
                      <span className="col-span-5 text-gray-600 leading-snug">Heavy cabinets anchored in West/South.</span>
                    </div>
                    <div className="grid grid-cols-12 items-center">
                      <span className="col-span-4 font-semibold text-gray-800">Color & Lighting</span>
                      <span className="col-span-3 text-center">
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold text-[11px]">Optimal</span>
                      </span>
                      <span className="col-span-5 text-gray-600 leading-snug">Light pastel tones promote health energy.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Final Conclusion & Key Strengths Box */}
              <div className="rounded-2xl bg-[#FDFBF7] border border-[#EBE4D8] p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-serif font-bold text-gray-900 text-base">Final Conclusion</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {report.conclusion ||
                      `Your ${(report.room?.roomType || report.room?.name || "kitchen").toLowerCase()} demonstrates strong spatial harmony with a solid foundation in directional alignment, lighting, and elemental balance. With a few thoughtful Vastu refinements, your space achieves optimal wellness and positive energy.`}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif font-bold text-gray-900 text-base">Key Strengths</h4>
                  <ul className="space-y-1.5 text-xs text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B42]"></span>
                      <span>Optimal {(report.room?.roomType || report.room?.name || "kitchen").toLowerCase()} layout & space utilization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B42]"></span>
                      <span>Good natural light entry and ventilation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B42]"></span>
                      <span>Harmonized color palette matching zone element</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B42]"></span>
                      <span>Positive Vastu energy balance across main zones</span>
                    </li>
                  </ul>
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
