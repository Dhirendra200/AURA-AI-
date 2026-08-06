import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import Button from "../../../components/ui/Button";

import { projectSchema } from "../validation/projectSchema";
import useProjects from "../hooks/useProjects";

// ==========================================
// Interior Styles
// ==========================================

const interiorStyles = [
  {
    value: "Modern",
    label: "Modern",
  },
  {
    value: "Minimalist",
    label: "Minimalist",
  },
  {
    value: "Contemporary",
    label: "Contemporary",
  },
  {
    value: "Scandinavian",
    label: "Scandinavian",
  },
  {
    value: "Industrial",
    label: "Industrial",
  },
  {
    value: "Traditional",
    label: "Traditional",
  },
  {
    value: "Bohemian",
    label: "Bohemian",
  },
  {
    value: "Japandi",
    label: "Japandi",
  },
];

// ==========================================
// Component
// ==========================================

const ProjectForm = ({
  mode = "create",
  project = null,
}) => {
  const navigate = useNavigate();

  const {
    createNewProject,
    editProject,
    loading,
  } = useProjects();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),

    defaultValues: {
      projectName: "",
      description: "",
      budget: "",
      interiorStyle: "",
      roomCount: 1,
    },
  });

  // ==========================================
  // Prefill Edit Form
  // ==========================================

  useEffect(() => {
    if (mode === "edit" && project) {
      reset({
        projectName: project.projectName,
        description: project.description,
        budget: project.budget,
        interiorStyle: project.interiorStyle,
        roomCount: project.roomCount,
      });
    }
  }, [mode, project, reset]);

  // ==========================================
  // Submit
  // ==========================================

  const onSubmit = async (data) => {
    try {
      let response;

      if (mode === "edit") {
        response = await editProject(
          project._id,
          data,
        );

        toast.success(
          "Project updated successfully.",
        );
      } else {
        response = await createNewProject(
          data,
        );

        toast.success(
          "Project created successfully.",
        );
      }

      navigate(`/projects/${response._id}`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong.",
      );
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      <Input
        label="Project Name"
        required
        error={errors.projectName?.message}
        {...register("projectName")}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Input
          type="number"
          label="Budget"
          required
          error={errors.budget?.message}
          {...register("budget")}
        />

        <Input
          type="number"
          label="Room Count"
          required
          error={errors.roomCount?.message}
          {...register("roomCount")}
        />
      </div>

      <Select
        label="Interior Style"
        required
        options={interiorStyles}
        error={errors.interiorStyle?.message}
        {...register("interiorStyle")}
      />

      <Textarea
        rows={5}
        label="Description"
        placeholder="Describe your interior design project..."
        error={errors.description?.message}
        {...register("description")}
      />

      <Button
        type="submit"
        loading={loading}
      >
        {mode === "edit"
          ? "Update Project"
          : "Create Project"}
      </Button>
    </form>
  );
};

export default ProjectForm;