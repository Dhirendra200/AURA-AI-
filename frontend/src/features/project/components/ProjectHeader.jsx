import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../../../components/ui/Button";

import ProjectStatusBadge from "./ProjectStatusBadge";
import DeleteProjectDialog from "./DeleteProjectDialog";

const ProjectHeader = ({ project }) => {
  const navigate = useNavigate();

  const [openDeleteDialog, setOpenDeleteDialog] =
    useState(false);

  return (
    <>
      <div className="mb-8 flex flex-col gap-6 rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">

        <div>
          <ProjectStatusBadge
            status={project.status}
          />

          <h1 className="mt-4 text-3xl font-serif text-gray-900">
            {project.projectName}
          </h1>

          {project.description && (
            <p className="mt-2 max-w-3xl text-sm text-gray-500">
              {project.description}
            </p>
          )}
        </div>

        <div className="flex gap-4">

          <button
            onClick={() =>
              navigate(
                `/projects/${project._id}/edit`,
              )
            }
            className="flex items-center gap-2 rounded-xl border border-[#EBE4D8] bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <Pencil size={18} className="text-gray-500" />
            Edit
          </button>

          <button
            onClick={() =>
              setOpenDeleteDialog(true)
            }
            className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-100"
          >
            <Trash2 size={18} />
            Delete
          </button>

        </div>

      </div>

      <DeleteProjectDialog
        open={openDeleteDialog}
        onClose={() =>
          setOpenDeleteDialog(false)
        }
        project={project}
      />
    </>
  );
};

export default ProjectHeader;