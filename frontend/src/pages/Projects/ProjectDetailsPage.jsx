import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  FolderKanban,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import useProjects from "../../features/project/hooks/useProjects";
import ProjectHeader from "../../features/project/components/ProjectHeader";
import ProjectInfoCard from "../../features/project/components/ProjectInfoCard";
import ProjectQuickActions from "../../features/project/components/ProjectQuickActions";

const ProjectDetailsPage = () => {
  const navigate = useNavigate();

  // 1. Changed projectId to id (matching the standard React Router :id pattern)
  const { id } = useParams();

  const {
    selectedProject,
    loading,
    error,
    fetchProject,
  } = useProjects();

  useEffect(() => {
    if (id === "new" || id === "create") {
      navigate("/projects/new", { replace: true });
      return;
    }
    if (id) {
      fetchProject(id);
    }
  }, [id, fetchProject, navigate]);

  // ===============================
  // Loading
  // ===============================
  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading Project..." />
      </DashboardLayout>
    );
  }

  // ===============================
  // Error
  // ===============================
  if (error) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={FolderKanban}
          title="Unable to Load Project"
          description={error}
          buttonText="Go Back"
          onAction={() => navigate("/projects")}
        />
      </DashboardLayout>
    );
  }

  // ===============================
  // No Project
  // ===============================
  if (!selectedProject) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={FolderKanban}
          title="Project Not Found"
          description="The requested project does not exist."
          buttonText="Back to Projects"
          onAction={() => navigate("/projects")}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Back Button */}
      <button
        onClick={() => navigate("/projects")}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#556B42]"
      >
        <ArrowLeft size={18} />
        Back to Projects
      </button>

      <div className="space-y-8">
        <ProjectHeader project={selectedProject} />
        <ProjectInfoCard project={selectedProject} />
        <ProjectQuickActions project={selectedProject} />
      </div>
    </DashboardLayout>
  );
};

export default ProjectDetailsPage;