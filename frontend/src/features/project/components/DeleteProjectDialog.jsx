import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import Button from "../../../components/ui/Button";
import useProjects from "../hooks/useProjects";

const DeleteProjectDialog = ({
  open,
  onClose,
  project,
}) => {
  const navigate = useNavigate();

  const {
    removeProject,
    loading,
  } = useProjects();

  if (!open) return null;

  const handleDelete = async () => {
    try {
      await removeProject(project._id);

      toast.success(
        "Project deleted successfully.",
      );

      navigate("/projects");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete project.",
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

      <div className="w-full max-w-md rounded-3xl bg-[#111827] p-8">

        <h2 className="text-2xl font-bold text-white">
          Delete Project
        </h2>

        <p className="mt-4 text-gray-400">
          Are you sure you want to delete
          <span className="font-semibold text-white">
            {" "}
            {project.projectName}
          </span>
          ?
        </p>

        <div className="mt-8 flex justify-end gap-4">

          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            loading={loading}
            onClick={handleDelete}
          >
            Delete
          </Button>

        </div>

      </div>

    </div>
  );
};

export default DeleteProjectDialog;