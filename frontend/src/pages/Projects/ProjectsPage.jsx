import { useEffect } from "react";
import { Plus, FolderKanban } from "lucide-react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";

import useProjects from "../../features/project/hooks/useProjects";

import ProjectGrid from "../../features/project/components/ProjectGrid";

const ProjectsPage = () => {
  const navigate = useNavigate();

  const {
    projects,
    loading,
    error,
    fetchProjects,
  } = useProjects();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // ==========================================
  // Loading State
  // ==========================================

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading projects..." />
      </DashboardLayout>
    );
  }

  // ==========================================
  // Error State
  // ==========================================

  if (error) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={FolderKanban}
          title="Unable to Load Projects"
          description={error}
          buttonText="Retry"
          onAction={fetchProjects}
        />
      </DashboardLayout>
    );
  }

  // ==========================================
  // Empty State
  // ==========================================

  if (!projects?.length) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={FolderKanban}
          title="No Projects Yet"
          description="Create your first interior design project to get started."
          buttonText="Create Project"
          onAction={() =>
            navigate("/projects/create")
          }
        />
      </DashboardLayout>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <DashboardLayout>
      {/* Header */}

      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Projects
          </h1>

          <p className="mt-2 text-gray-400">
            Manage and organize all your interior design projects.
          </p>
        </div>

        <button
          onClick={() =>
            navigate("/projects/create")
          }
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition-all duration-300 hover:bg-indigo-700"
        >
          <Plus size={18} />

          Create Project
        </button>

      </div>

      {/* Projects Grid */}

      <ProjectGrid
        projects={projects}
      />
    </DashboardLayout>
  );
};

export default ProjectsPage;