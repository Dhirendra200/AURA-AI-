import { useEffect } from "react";
import { Plus, ImagePlus, Sparkles, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useRooms from "../../room/hooks/useRooms";

const ProjectQuickActions = ({ project }) => {
  const navigate = useNavigate();
  const { rooms, fetchRooms } = useRooms();

  useEffect(() => {
    if (project?._id) {
      fetchRooms(project._id);
    }
  }, [project?._id, fetchRooms]);

  const hasRooms = rooms && rooms.length > 0;
  const firstRoomId = hasRooms ? rooms[0]._id : null;

  const handleAction = (type) => {
    switch (type) {
      case "add-room":
        navigate(`/projects/${project._id}/rooms/create`);
        break;

      case "upload-images":
        if (firstRoomId) {
          navigate(`/rooms/${firstRoomId}/upload`);
        } else {
          toast.error("Please create a room first to upload images.");
          navigate(`/projects/${project._id}/rooms/create`);
        }
        break;

      case "ai-analysis":
        if (firstRoomId) {
          navigate(`/rooms/${firstRoomId}/analysis`);
        } else {
          toast.error("Please create a room first to perform AI analysis.");
          navigate(`/projects/${project._id}/rooms/create`);
        }
        break;

      case "generate-report":
        if (firstRoomId) {
          navigate(`/rooms/${firstRoomId}/report`);
        } else {
          toast.error("Please create a room first to generate a report.");
          navigate(`/projects/${project._id}/rooms/create`);
        }
        break;

      default:
        break;
    }
  };

  const actions = [
    {
      type: "add-room",
      title: "Add Room",
      icon: Plus,
      color: "bg-[#556B42]/10 text-[#556B42]",
    },
    {
      type: "upload-images",
      title: "Upload Images",
      icon: ImagePlus,
      color: "bg-emerald-500/10 text-emerald-600",
    },
    {
      type: "ai-analysis",
      title: "AI Analysis",
      icon: Sparkles,
      color: "bg-amber-500/10 text-amber-600",
    },
    {
      type: "generate-report",
      title: "Generate Report",
      icon: FileText,
      color: "bg-rose-500/10 text-rose-600",
    },
  ];

  return (
    <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-serif text-gray-900">Quick Actions</h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              onClick={() => handleAction(action.type)}
              className="rounded-2xl border border-[#EBE4D8] bg-[#FDFBF7] p-6 text-left transition hover:border-[#556B42] hover:bg-white hover:shadow-md cursor-pointer"
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${action.color}`}
              >
                <Icon size={26} />
              </div>

              <p className="font-medium text-gray-900">{action.title}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectQuickActions;
