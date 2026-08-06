import {
  Plus,
  ImagePlus,
  Sparkles,
  FileText,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const ProjectQuickActions = ({
  project,
}) => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Add Room",
      icon: Plus,
      route: `/projects/${project._id}/rooms/create`,
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Upload Images",
      icon: ImagePlus,
      route: `/projects/${project._id}/upload`,
      color: "bg-emerald-500/10 text-emerald-400",
    },
    {
      title: "AI Analysis",
      icon: Sparkles,
      route: `/projects/${project._id}/analysis`,
      color: "bg-yellow-500/10 text-yellow-400",
    },
    {
      title: "Generate Report",
      icon: FileText,
      route: `/projects/${project._id}/report`,
      color: "bg-red-500/10 text-red-400",
    },
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        Quick Actions
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              onClick={() =>
                navigate(action.route)
              }
              className="rounded-2xl border border-white/10 bg-[#1A2235] p-6 transition hover:border-indigo-500 hover:bg-[#202B45]"
            >
              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${action.color}`}
              >
                <Icon size={28} />
              </div>

              <p className="font-medium text-white">
                {action.title}
              </p>
            </button>
          );
        })}

      </div>

    </div>
  );
};

export default ProjectQuickActions;