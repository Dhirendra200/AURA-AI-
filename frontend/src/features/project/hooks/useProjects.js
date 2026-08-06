import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  projectStart,
  projectFailure,
  setProjects,
  setSelectedProject,
  addProject,
  updateProject,
  deleteProject,
} from "../slice/projectSlice";

import {
  getProjects,
  getProjectById,
  createProject,
  updateProject as updateProjectApi,
  deleteProject as deleteProjectApi,
} from "../api/project.api";

// ==========================================
// Helper
// ==========================================

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.message ||
  fallback;

const useProjects = () => {
  const dispatch = useDispatch();

  const projectState = useSelector(
    (state) => state.project,
  );

  // ==========================================
  // Fetch All Projects
  // ==========================================

  const fetchProjects = useCallback(async () => {
    try {
      dispatch(projectStart());

      const response = await getProjects();

      dispatch(
        setProjects(response.projects || []),
      );
    } catch (error) {
      dispatch(
        projectFailure(
          getErrorMessage(
            error,
            "Failed to load projects.",
          ),
        ),
      );
    }
  }, [dispatch]);

  // ==========================================
  // Fetch Single Project
  // ==========================================

  const fetchProject = useCallback(
    async (projectId) => {
      try {
        dispatch(projectStart());

        const response =
          await getProjectById(projectId);

        dispatch(
          setSelectedProject(
            response.project,
          ),
        );
      } catch (error) {
        dispatch(
          projectFailure(
            getErrorMessage(
              error,
              "Failed to load project.",
            ),
          ),
        );
      }
    },
    [dispatch],
  );

  // ==========================================
  // Create Project
  // ==========================================

  const createNewProject = useCallback(
    async (projectData) => {
      try {
        dispatch(projectStart());

        const response =
          await createProject(projectData);

        dispatch(
          addProject(response.project),
        );

        return response.project;
      } catch (error) {
        dispatch(
          projectFailure(
            getErrorMessage(
              error,
              "Failed to create project.",
            ),
          ),
        );

        throw error;
      }
    },
    [dispatch],
  );

  // ==========================================
  // Update Project
  // ==========================================

  const editProject = useCallback(
    async (
      projectId,
      projectData,
    ) => {
      try {
        dispatch(projectStart());

        const response =
          await updateProjectApi(
            projectId,
            projectData,
          );

        dispatch(
          updateProject(response.project),
        );

        return response.project;
      } catch (error) {
        dispatch(
          projectFailure(
            getErrorMessage(
              error,
              "Failed to update project.",
            ),
          ),
        );

        throw error;
      }
    },
    [dispatch],
  );

  // ==========================================
  // Delete Project
  // ==========================================

  const removeProject = useCallback(
    async (projectId) => {
      try {
        dispatch(projectStart());

        await deleteProjectApi(projectId);

        dispatch(deleteProject(projectId));
      } catch (error) {
        dispatch(
          projectFailure(
            getErrorMessage(
              error,
              "Failed to delete project.",
            ),
          ),
        );

        throw error;
      }
    },
    [dispatch],
  );

  return {
    ...projectState,

    fetchProjects,
    fetchProject,

    createNewProject,
    editProject,
    removeProject,
  };
};

export default useProjects;