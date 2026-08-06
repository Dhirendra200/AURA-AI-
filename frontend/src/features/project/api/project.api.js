import api from "../../../api/axios";

// ==========================================
// Get All Projects
// ==========================================

export const getProjects = async () => {
  const { data } = await api.get("/projects");
  return data;
};

// ==========================================
// Get Single Project
// ==========================================

export const getProjectById = async (projectId) => {
  const { data } = await api.get(
    `/projects/${projectId}`,
  );

  return data;
};

// ==========================================
// Create Project
// ==========================================

export const createProject = async (projectData) => {
  const { data } = await api.post(
    "/projects",
    projectData,
  );

  return data;
};

// ==========================================
// Update Project
// ==========================================

export const updateProject = async (
  projectId,
  projectData,
) => {
  const { data } = await api.put(
    `/projects/${projectId}`,
    projectData,
  );

  return data;
};

// ==========================================
// Delete Project
// ==========================================

export const deleteProject = async (
  projectId,
) => {
  const { data } = await api.delete(
    `/projects/${projectId}`,
  );

  return data;
};