import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";

import ProjectForm from "../../features/project/components/ProjectForm";
import useProjects from "../../features/project/hooks/useProjects";

import { FolderKanban } from "lucide-react";

const EditProjectPage = () => {
  const navigate = useNavigate();

  const { projectId } = useParams();

  const {
    loading,
    error,
    selectedProject,
    fetchProject,
  } = useProjects();

  useEffect(() => {
    if (projectId) {
      fetchProject(projectId);
    }
  }, [projectId, fetchProject]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading Project..." />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={FolderKanban}
          title="Unable to Load Project"
          description={error}
          buttonText="Back"
          onAction={() => navigate("/projects")}
        />
      </DashboardLayout>
    );
  }

  if (!selectedProject) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={FolderKanban}
          title="Project Not Found"
          description="This project no longer exists."
          buttonText="Back"
          onAction={() => navigate("/projects")}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-5xl bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm">

        <div className="mb-8">

          <h1 className="text-3xl font-serif text-gray-900">
            Edit Project
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Update your project information.
          </p>

        </div>

        <ProjectForm
          mode="edit"
          project={selectedProject}
        />

      </div>

    </DashboardLayout>
  );
};

export default EditProjectPage;