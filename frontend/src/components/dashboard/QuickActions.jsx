import { motion } from "framer-motion";
import {
  Plus,
  Upload,
  Sparkles,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "New Project",
      subtitle: "Create a new interior project",
      icon: Plus,
      color: "from-indigo-500 to-violet-600",
      path: "/projects/create",
    },
    {
      title: "Upload Room",
      subtitle: "Upload room images",
      icon: Upload,
      color: "from-emerald-500 to-green-600",
      path: "/rooms/upload",
    },
    {
      title: "AI Analysis",
      subtitle: "Analyze your room",
      icon: Sparkles,
      color: "from-amber-500 to-orange-600",
      path: "/ai",
    },
    {
      title: "Generate Report",
      subtitle: "Download PDF report",
      icon: FileText,
      color: "from-rose-500 to-pink-600",
      path: "/reports",
    },
  ];

  return (
    <section>

      <div className="mb-6">

        <h2 className="text-2xl font-bold text-white">
          Quick Actions
        </h2>

        <p className="mt-2 text-gray-400">
          Start your next AI-powered design task.
        </p>

      </div>

      <div className="grid gap-5 sm:grid-cols-2">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <motion.button
              key={action.title}
              whileHover={{
                y: -5,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              transition={{
                duration: 0.2,
              }}
              onClick={() =>
                navigate(action.path)
              }
              className={`rounded-3xl bg-gradient-to-r ${action.color} p-6 text-left shadow-xl`}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">

                <Icon size={28} />

              </div>

              <h3 className="text-xl font-semibold text-white">

                {action.title}

              </h3>

              <p className="mt-2 text-sm text-white/80">

                {action.subtitle}

              </p>

            </motion.button>
          );
        })}

      </div>

    </section>
  );
};

export default QuickActions;