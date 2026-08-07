import DashboardLayout from "../../layouts/DashboardLayout";
import ProjectForm from "../../features/project/components/ProjectForm";
import useProjects from "../../features/project/hooks/useProjects";
import { useNavigate } from "react-router-dom";

const CreateProjectPage = () => {
  const navigate = useNavigate();
  const { createProject } = useProjects();

  const handleFormSubmit = async (formData) => {
    try {
      await createProject(formData);
      navigate("/projects");
    } catch (err) {
      console.error("Failed to create project:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-gray-900">
            Create New Project
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Set up your interior design project and start your AI-powered design journey.
          </p>
        </div>

        <ProjectForm onSubmit={handleFormSubmit} />
      </div>
    </DashboardLayout>
  );
};

export default CreateProjectPage;