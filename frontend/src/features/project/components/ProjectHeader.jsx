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
      <div className="mb-8 flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#111827] p-8 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <ProjectStatusBadge
            status={project.status}
          />

          <h1 className="mt-4 text-4xl font-bold text-white">
            {project.projectName}
          </h1>

          {project.description && (
            <p className="mt-3 max-w-3xl text-gray-400">
              {project.description}
            </p>
          )}
        </div>

        <div className="flex gap-4">

          <Button
            variant="secondary"
            onClick={() =>
              navigate(
                `/projects/${project._id}/edit`,
              )
            }
          >
            <Pencil size={18} />

            Edit
          </Button>

          <Button
            variant="danger"
            onClick={() =>
              setOpenDeleteDialog(true)
            }
          >
            <Trash2 size={18} />

            Delete
          </Button>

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