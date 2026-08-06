import { motion } from "framer-motion";
import {
  CalendarDays,
  FolderKanban,
  Pencil,
} from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";

import ProjectStatusBadge from "./ProjectStatusBadge";

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-white/10 bg-[#111827] p-6 transition hover:border-indigo-500"
    >
      {/* Header */}

      <div className="flex items-start justify-between">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15">

          <FolderKanban
            size={28}
            className="text-indigo-400"
          />

        </div>

        <ProjectStatusBadge
          status={project.status}
        />

      </div>

      {/* Title */}

      <h2 className="mt-6 text-2xl font-semibold text-white">
        {project.projectName}
      </h2>

      {/* Description */}

      <p className="mt-3 line-clamp-2 text-gray-400">
        {project.description || "No description"}
      </p>

      {/* Info */}

      <div className="mt-6 space-y-3">

        <div className="flex justify-between">

          <span className="text-gray-400">
            Budget
          </span>

          <span className="font-medium text-white">
            ₹ {project.budget}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-400">
            Style
          </span>

          <span className="font-medium text-white">
            {project.interiorStyle}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-400">
            Rooms
          </span>

          <span className="font-medium text-white">
            {project.roomCount}
          </span>

        </div>

      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <div className="flex items-center gap-2 text-sm text-gray-500">

          <CalendarDays size={16} />

          {project.createdAt
            ? format(
                new Date(project.createdAt),
                "dd MMM yyyy",
              )
            : "--"}

        </div>

        <button
          onClick={() =>
            navigate(`/projects/${project._id}`)
          }
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Pencil size={16} />

          Open
        </button>

      </div>

    </motion.div>
  );
};

export default ProjectCard;