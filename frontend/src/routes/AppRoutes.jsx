import { Routes, Route, Navigate } from "react-router-dom";

import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";

import AuthLayout from "../layouts/AuthLayout";

// ==========================================
// Authentication
// ==========================================

import LoginPage from "../pages/Login/LoginPage";
import RegisterPage from "../pages/Register/RegisterPage";

// ==========================================
// Dashboard
// ==========================================

import DashboardPage from "../pages/Dashboard/DashboardPage";

// ==========================================
// Projects
// ==========================================

import ProjectsPage from "../pages/Projects/ProjectsPage";
import CreateProjectPage from "../pages/Projects/CreateProjectPage";
import ProjectDetailsPage from "../pages/Projects/ProjectDetailsPage";
import EditProjectPage from "../pages/Projects/EditProjectPage";

// ==========================================
// Rooms
// ==========================================

import RoomsPage from "../pages/Rooms/RoomsPage";
import CreateRoomPage from "../pages/Rooms/CreateRoomPage";
import RoomDetailsPage from "../pages/Rooms/RoomDetailsPage";
import EditRoomPage from "../pages/Rooms/EditRoomPage";

// ==========================================
// Shared
// ==========================================

import NotFoundPage from "../pages/NotFound/NotFoundPage";

import UploadImagesPage from "../pages/Images/UploadImagesPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* ====================================== */}
      {/* Public Routes */}
      {/* ====================================== */}

      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      {/* ====================================== */}
      {/* Protected Routes */}
      {/* ====================================== */}

      <Route path="/rooms/:roomId/images" element={<UploadImagesPage />} />

      <Route element={<ProtectedRoute />}>
        {/* Dashboard */}

        <Route path="/dashboard" element={<DashboardPage />} />

        {/* =============================== */}
        {/* Projects */}
        {/* =============================== */}

        <Route path="/projects" element={<ProjectsPage />} />

        <Route path="/projects/create" element={<CreateProjectPage />} />

        <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />

        <Route path="/projects/:projectId/edit" element={<EditProjectPage />} />

        {/* =============================== */}
        {/* Rooms */}
        {/* =============================== */}

        <Route path="/projects/:projectId/rooms" element={<RoomsPage />} />

        <Route
          path="/projects/:projectId/rooms/create"
          element={<CreateRoomPage />}
        />

        <Route path="/rooms/:roomId" element={<RoomDetailsPage />} />

        <Route path="/rooms/:roomId/edit" element={<EditRoomPage />} />
      </Route>

      {/* ====================================== */}
      {/* Default Route */}
      {/* ====================================== */}

      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* ====================================== */}
      {/* 404 */}
      {/* ====================================== */}

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
