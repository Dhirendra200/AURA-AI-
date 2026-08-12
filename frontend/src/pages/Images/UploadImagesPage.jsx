import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Sun, Maximize2, Layers, CheckCircle2, ArrowLeft, ArrowRight, Plus, FolderKanban } from "lucide-react";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";
import ImageUploader from "../../features/image/components/ImageUploader";
import ImageGallery from "../../features/image/components/ImageGallery";
import api from "../../api/axios";

const UploadImagesPage = () => {
  const { roomId: paramRoomId } = useParams();
  const navigate = useNavigate();
  const [activeRoomId, setActiveRoomId] = useState(paramRoomId || null);
  const [resolvingRoom, setResolvingRoom] = useState(!paramRoomId);
  const [noProjectsYet, setNoProjectsYet] = useState(false);

  useEffect(() => {
    if (paramRoomId) {
      setActiveRoomId(paramRoomId);
      setResolvingRoom(false);
      return;
    }

    // Attempt to fallback-resolve latest project room ID
    api.get("/projects")
      .then(async (res) => {
        const projects = res.data.projects || res.data || [];
        if (!projects || projects.length === 0) {
          setNoProjectsYet(true);
          setResolvingRoom(false);
          return;
        }

        const latestProj = projects[0];
        try {
          const roomRes = await api.get(`/rooms/project/${latestProj._id}`);
          const rooms = roomRes.data.rooms || roomRes.data || [];
          if (rooms && rooms.length > 0) {
            setActiveRoomId(rooms[0]._id);
          } else {
            setNoProjectsYet(true);
          }
        } catch (err) {
          setNoProjectsYet(true);
        } finally {
          setResolvingRoom(false);
        }
      })
      .catch(() => {
        setNoProjectsYet(true);
        setResolvingRoom(false);
      });
  }, [paramRoomId]);

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-8 pb-12">
        {/* Header & Subtitle */}
        <div>
          <h1 className="text-3xl font-serif text-gray-900">
            Upload Room Images
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Upload clear images of your room to get the best AI analysis and Vastu recommendations.
          </p>
        </div>

        {/* Step Indicator Bar matching Figma */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EBE4D8] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 font-medium text-sm">
              <CheckCircle2 size={18} className="text-[#556B42]" />
            </div>
            <span className="text-sm font-medium text-gray-500">Room Details</span>
          </div>

          <div className="hidden h-px flex-1 bg-[#EBE4D8] md:block mx-4" />

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#556B42] text-white font-medium text-sm shadow-sm">
              2
            </div>
            <span className="text-sm font-semibold text-gray-900">Upload Room</span>
          </div>

          <div className="hidden h-px flex-1 bg-[#EBE4D8] md:block mx-4" />

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 font-medium text-sm">
              3
            </div>
            <span className="text-sm font-medium text-gray-500">AI Analysis</span>
          </div>

          <div className="hidden h-px flex-1 bg-[#EBE4D8] md:block mx-4" />

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 font-medium text-sm">
              4
            </div>
            <span className="text-sm font-medium text-gray-500">Recommendations</span>
          </div>
        </div>

        {resolvingRoom ? (
          <div className="py-16 text-center text-gray-400">
            <div className="w-10 h-10 border-4 border-[#556B42] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-sm font-medium">Resolving active room...</p>
          </div>
        ) : noProjectsYet && !activeRoomId ? (
          /* Empty Room Prompt for New Users */
          <div className="rounded-3xl border border-dashed border-[#EBE4D8] bg-white p-16 text-center shadow-sm space-y-4">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#556B42]/10 text-[#556B42]">
              <FolderKanban size={36} />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h2 className="text-xl font-serif text-gray-900 font-semibold">
                No Active Room Selected
              </h2>
              <p className="text-sm text-gray-500">
                To upload room photos for AI evaluation, please create a project and room first.
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => navigate("/projects/new")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-8 py-3.5 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] cursor-pointer"
              >
                <Plus size={18} /> Create a Project & Room
              </button>
            </div>
          </div>
        ) : (
          /* Main Content Grid (Upload/Gallery left, Tips right) */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left 2 Columns: Uploader & Gallery */}
            <div className="lg:col-span-2 space-y-8">
              <ImageUploader roomId={activeRoomId} />
              <div className="space-y-4">
                <h2 className="text-xl font-serif text-gray-900">Uploaded Gallery</h2>
                <ImageGallery roomId={activeRoomId} />
              </div>
            </div>

            {/* Right Column: Tips Card matching Figma */}
            <div className="rounded-3xl border border-[#EBE4D8] bg-white p-6 shadow-sm space-y-6 h-fit">
              <h3 className="text-lg font-serif text-gray-900">
                Tips for best results
              </h3>

              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#556B42]/10 p-2 text-[#556B42] shrink-0 mt-0.5">
                    <Sun size={18} />
                  </div>
                  <div>
                    <span className="font-medium text-gray-900 block">Take photos in natural light</span>
                    <span className="text-xs text-gray-500">Avoid harsh shadows and flash for clear details.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#556B42]/10 p-2 text-[#556B42] shrink-0 mt-0.5">
                    <Maximize2 size={18} />
                  </div>
                  <div>
                    <span className="font-medium text-gray-900 block">Capture all corners</span>
                    <span className="text-xs text-gray-500">Ensure room dimensions and boundaries are visible.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#556B42]/10 p-2 text-[#556B42] shrink-0 mt-0.5">
                    <Layers size={18} />
                  </div>
                  <div>
                    <span className="font-medium text-gray-900 block">Avoid clutter</span>
                    <span className="text-xs text-gray-500">Clear out loose items to get accurate Vastu grid scoring.</span>
                  </div>
                </li>
              </ul>

              <div className="rounded-2xl bg-[#FDFBF7] p-4 border border-[#EBE4D8] text-center">
                <div className="text-xs font-medium text-[#556B42] uppercase tracking-wider mb-1">AI Scanner Ready</div>
                <p className="text-xs text-gray-500">Our computer vision model will evaluate layout orientation instantly.</p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-[#EBE4D8]">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-[#EBE4D8] bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 shadow-sm cursor-pointer"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <button
            onClick={() => {
              if (activeRoomId) {
                navigate(`/rooms/${activeRoomId}/analysis`);
              } else {
                toast.error("Please create a project and room first.");
                navigate("/projects/new");
              }
            }}
            className="flex items-center gap-2 rounded-xl bg-[#556B42] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#4A5D34] shadow-md shadow-[#556B42]/10 cursor-pointer"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UploadImagesPage;