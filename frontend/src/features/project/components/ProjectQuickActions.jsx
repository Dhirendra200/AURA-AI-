import { Plus, ImagePlus, Sparkles, FileText } from "lucide-react";

import { useNavigate } from "react-router-dom";

const ProjectQuickActions = ({ project }) => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Add Room",
      icon: Plus,
      route: `/projects/${project._id}/rooms/create`,
      color: "bg-[#556B42]/10 text-[#556B42]",
    },
    {
      title: "Upload Images",
      icon: ImagePlus,
      // Ensure it targets the room's image upload route with a real roomId
      route: `/projects/${project._id}/rooms`,
      color: "bg-emerald-500/10 text-emerald-600",
    },
    {
      title: "AI Analysis",
      icon: Sparkles,
      route: `/projects/${project._id}/analysis`,
      color: "bg-amber-500/10 text-amber-600",
    },
    {
      title: "Generate Report",
      icon: FileText,
      route: `/projects/${project._id}/report`,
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
              onClick={() => navigate(action.route)}
              className="rounded-2xl border border-[#EBE4D8] bg-[#FDFBF7] p-6 text-left transition hover:border-[#556B42] hover:bg-white hover:shadow-md"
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
