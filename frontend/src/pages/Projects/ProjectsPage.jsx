import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FolderKanban, Plus, ArrowRight, DoorOpen, Calendar, Trash2, Edit } from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardLayout";
import useProjects from "../../features/project/hooks/useProjects";

const ProjectsPage = () => {
  const navigate = useNavigate();
  const { projects, loading, error, fetchProjects, deleteProject } = useProjects();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDelete = async (e, projectId) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await deleteProject(projectId);
        toast.success("Project deleted successfully.");
      } catch (err) {
        toast.error("Failed to delete project.");
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-8 pb-16">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm">
          <div>
            <h1 className="text-3xl font-serif text-gray-900">My Projects</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your interior planning projects, room configurations, and AI design reports.
            </p>
          </div>

          <button
            onClick={() => navigate("/projects/new")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] cursor-pointer shrink-0"
          >
            <Plus size={18} /> Create New Project
          </button>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="py-20 text-center text-gray-400">
            <div className="w-10 h-10 border-4 border-[#556B42] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-sm font-medium">Loading your projects...</p>
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
            {error}
          </div>
        ) : !projects || projects.length === 0 ? (
          /* Empty State for New Users */
          <div className="rounded-3xl border border-dashed border-[#EBE4D8] bg-white p-16 text-center shadow-sm space-y-4">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#556B42]/10 text-[#556B42]">
              <FolderKanban size={36} />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h2 className="text-xl font-serif text-gray-900 font-semibold">
                No Projects Yet
              </h2>
              <p className="text-sm text-gray-500">
                You haven't created any interior design projects yet. Start by creating your first project to unlock AI design, room analysis, and Vastu planning.
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => navigate("/projects/new")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-8 py-3.5 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] cursor-pointer"
              >
                <Plus size={18} /> Create Your First Project
              </button>
            </div>
          </div>
        ) : (
          /* Projects Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project._id}
                onClick={() => navigate(`/projects/${project._id}`)}
                className="group bg-white rounded-3xl border border-[#EBE4D8] p-6 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#556B42]/10 text-[#556B42] text-xs font-semibold rounded-full">
                      {project.interiorStyle || "Modern"}
                    </span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate(`/projects/${project._id}/edit`); }}
                        className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100"
                        title="Edit Project"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={(e) => handleDelete(e, project._id)}
                        className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                        title="Delete Project"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-serif font-semibold text-gray-900 group-hover:text-[#556B42] transition">
                      {project.projectName || project.name}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                      {project.description || "Custom interior design and Vastu layout configuration."}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EBE4D8] flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1.5 font-medium text-gray-700">
                    <DoorOpen size={16} className="text-[#556B42]" />
                    <span>{project.rooms?.length || project.roomCount || 0} Rooms</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#556B42] font-semibold">
                    <span>View Project</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ProjectsPage;