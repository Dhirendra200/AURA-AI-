import { createSlice } from "@reduxjs/toolkit";

// ==========================================
// Initial State
// ==========================================

const token = localStorage.getItem("token");

const initialState = {
  user: null,
  token,
  isAuthenticated: !!token,
  loading: !!token,
  error: null,
};

// ==========================================
// Auth Slice
// ==========================================

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    // ==========================
    // Request Started
    // ==========================

    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    // ==========================
    // Login / Register Success
    // ==========================

    authSuccess: (state, action) => {
      state.loading = false;

      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;

      localStorage.setItem("token", action.payload.token);
      if (action.payload.user) {
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      }
    },

    // ==========================
    // Load User Success
    // ==========================

    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
      if (action.payload) {
        localStorage.setItem("user", JSON.stringify(action.payload));
      }
    },

    // ==========================
    // Request Failed
    // ==========================

    authFailure: (state, action) => {
      state.loading = false;
      state.error =
        action.payload || "Authentication failed.";
    },

    // ==========================
    // Clear Error
    // ==========================

    clearError: (state) => {
      state.error = null;
    },

    // ==========================
    // Logout
    // ==========================

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

// ==========================================
// Actions
// ==========================================

export const {
  authStart,
  authSuccess,
  authFailure,
  clearError,
  setUser,
  logout,
} = authSlice.actions;

// ==========================================
// Reducer
// ==========================================

export default authSlice.reducer;