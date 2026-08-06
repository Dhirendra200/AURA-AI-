import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: [],
  selectedProject: null,

  loading: false,
  error: null,

  search: "",
  sort: "latest",
};

const projectSlice = createSlice({
  name: "project",

  initialState,

  reducers: {
    // ============================
    // Request Started
    // ============================

    projectStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    // ============================
    // Load Projects
    // ============================

    setProjects: (state, action) => {
      state.loading = false;
      state.projects = action.payload;
    },

    // ============================
    // Selected Project
    // ============================

    setSelectedProject: (state, action) => {
      state.selectedProject = action.payload;
      state.loading = false;
    },

    // ============================
    // Add Project
    // ============================

    addProject: (state, action) => {
      state.projects.unshift(action.payload);
      state.loading = false;
    },

    // ============================
    // Update Project
    // ============================

    updateProject: (state, action) => {
      state.projects = state.projects.map((project) =>
        project._id === action.payload._id
          ? action.payload
          : project,
      );

      if (
        state.selectedProject?._id === action.payload._id
      ) {
        state.selectedProject = action.payload;
      }

      state.loading = false;
    },

    // ============================
    // Delete Project
    // ============================

    deleteProject: (state, action) => {
      state.projects = state.projects.filter(
        (project) => project._id !== action.payload,
      );

      if (
        state.selectedProject?._id === action.payload
      ) {
        state.selectedProject = null;
      }

      state.loading = false;
    },

    // ============================
    // Search
    // ============================

    setSearch: (state, action) => {
      state.search = action.payload;
    },

    // ============================
    // Sort
    // ============================

    setSort: (state, action) => {
      state.sort = action.payload;
    },

    // ============================
    // Error
    // ============================

    projectFailure: (state, action) => {
      state.loading = false;
      state.error =
        action.payload || "Something went wrong.";
    },

    clearProjectError: (state) => {
      state.error = null;
    },

    clearSelectedProject: (state) => {
      state.selectedProject = null;
    },
  },
});

export const {
  projectStart,
  setProjects,
  setSelectedProject,
  addProject,
  updateProject,
  deleteProject,
  setSearch,
  setSort,
  projectFailure,
  clearProjectError,
  clearSelectedProject,
} = projectSlice.actions;

export default projectSlice.reducer;