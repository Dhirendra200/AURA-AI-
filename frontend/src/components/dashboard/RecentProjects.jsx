import { motion } from "framer-motion";
import {
  ArrowRight,
  FolderKanban,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const RecentProjects = ({
  projects = [],
}) => {
  const navigate = useNavigate();

  return (
    <section className="rounded-3xl border border-white/10 bg-[#111827] p-6">

      {/* Header */}

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Recent Projects
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Continue working on your latest designs.
          </p>

        </div>

        <button
          onClick={() => navigate("/projects")}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
        >
          View All

          <ArrowRight size={16} />
        </button>

      </div>

      {/* Empty State */}

      {projects.length === 0 ? (

        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 py-16">

          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-500/10">

            <FolderKanban
              size={38}
              className="text-indigo-400"
            />

          </div>

          <h3 className="text-xl font-semibold text-white">
            No Projects Yet
          </h3>

          <p className="mt-3 max-w-md text-center text-gray-400">
            Create your first AI interior project and
            start transforming your ideas into reality.
          </p>

          <button
            onClick={() =>
              navigate("/projects/create")
            }
            className="mt-8 flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-700"
          >
            <Plus size={18} />

            Create Project
          </button>

        </div>

      ) : (

        <div className="space-y-4">

          {projects.map((project) => (

            <motion.div
              key={project._id}
              whileHover={{
                y: -3,
              }}
              transition={{
                duration: 0.2,
              }}
              onClick={() =>
                navigate(`/projects/${project._id}`)
              }
              className="cursor-pointer rounded-2xl border border-white/10 bg-[#0D1323] p-5 transition hover:border-indigo-500/40"
            >

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-lg font-semibold text-white">

                    {project.projectName}

                  </h3>

                  <p className="mt-1 text-sm text-gray-400">

                    {project.interiorStyle}

                  </p>

                </div>

                <ArrowRight
                  size={20}
                  className="text-gray-500"
                />

              </div>

              <div className="mt-5 flex flex-wrap gap-2">

                <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs text-indigo-300">

                  ₹ {project.budget}

                </span>

                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">

                  {project.roomCount} Rooms

                </span>

              </div>

            </motion.div>

          ))}

        </div>

      )}

    </section>
  );
};

export default RecentProjects;