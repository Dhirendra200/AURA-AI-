import DashboardLayout from "../../layouts/DashboardLayout";
import ProjectForm from "../../features/project/components/ProjectForm";

const CreateProjectPage = () => {
  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">

          <h1 className="text-4xl font-bold text-white">
            Create New Project
          </h1>

          <p className="mt-3 text-gray-400">
            Set up your interior design project and start your AI-powered design journey.
          </p>

        </div>

        <ProjectForm />

      </div>
    </DashboardLayout>
  );
};

export default CreateProjectPage;