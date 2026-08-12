import { Routes, Route, Navigate } from "react-router-dom";

// Route Guards
import PublicRoute from "./routes/PublicRoute";
import ProtectedRoute from "./routes/ProtectedRoute";

// Auth & Public Pages
import LandingPage from "./pages/Landing/LandingPage";
import LoginPage from "./pages/Login/LoginPage";
import RegisterPage from "./pages/Register/RegisterPage";
import NotFoundPage from "./pages/NotFound/NotFoundPage";

// Dashboard Page
import DashboardPage from "./pages/Dashboard/DashboardPage";

// Project Pages
import ProjectsPage from "./pages/Projects/ProjectsPage";
import CreateProjectPage from "./pages/Projects/CreateProjectPage";
import EditProjectPage from "./pages/Projects/EditProjectPage";
import ProjectDetailsPage from "./pages/Projects/ProjectDetailsPage";

// Room Pages
import CreateRoomPage from "./pages/Rooms/CreateRoomPage";
import RoomsPage from "./pages/Rooms/RoomsPage";
import RoomDetailsPage from "./pages/Rooms/RoomDetailsPage";
import EditRoomPage from "./pages/Rooms/EditRoomPage";

// AI, Analysis, Harmony, Images, Report & Settings Pages
import AIDesignerPage from "./pages/AI/AIDesignerPage";
import AnalysisPage from "./pages/Analysis/AnalysisPage";
import HarmonyPage from "./pages/Harmony/HarmonyPage";
import UploadImagesPage from "./pages/Images/UploadImagesPage";
import ReportPage from "./pages/Reports/ReportPage";
import SettingsPage from "./pages/Settings/SettingsPage";
import DesignGalleryPage from "./pages/Gallery/DesignGalleryPage";
import VastuIntelligencePage from "./pages/Vastu/VastuIntelligencePage";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import api from "./api/axios";
import { setUser, logout, authStart } from "./features/auth/slice/authSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(authStart());
      api
        .get("/auth/profile")
        .then((res) => {
          if (res.data && res.data.user) {
            dispatch(setUser(res.data.user));
          } else {
            dispatch(logout());
          }
        })
        .catch(() => {
          dispatch(logout());
        });
    }
  }, [dispatch]);

  return (
    <Routes>
      {/* Public Unauthenticated Routes */}
      <Route path="/" element={<LandingPage />} />

      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected Authenticated Routes */}
      <Route element={<ProtectedRoute />}>
        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Projects */}
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/new" element={<CreateProjectPage />} />
        <Route path="/projects/create" element={<CreateProjectPage />} />
        <Route path="/projects/:id" element={<ProjectDetailsPage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />
        <Route path="/projects/:id/edit" element={<EditProjectPage />} />
        <Route path="/projects/:projectId/edit" element={<EditProjectPage />} />

        {/* Project Sub-Routes */}
        <Route path="/projects/:projectId/rooms" element={<RoomsPage />} />
        <Route path="/projects/:projectId/rooms/create" element={<CreateRoomPage />} />
        <Route path="/projects/:projectId/rooms/:roomId/upload" element={<UploadImagesPage />} />
        <Route path="/projects/:projectId/rooms/:roomId/edit" element={<EditRoomPage />} />
        <Route path="/projects/:projectId/rooms/:roomId/analysis" element={<AnalysisPage />} />
        <Route path="/projects/:projectId/rooms/:roomId/report" element={<ReportPage />} />

        {/* Direct Room Routes */}
        <Route path="/rooms/:roomId" element={<RoomDetailsPage />} />
        <Route path="/rooms/:roomId/upload" element={<UploadImagesPage />} />
        <Route path="/rooms/:roomId/images" element={<UploadImagesPage />} />
        <Route path="/rooms/:roomId/edit" element={<EditRoomPage />} />
        <Route path="/rooms/:roomId/analysis" element={<AnalysisPage />} />
        <Route path="/rooms/:roomId/report" element={<ReportPage />} />
        <Route path="/rooms/:roomId/harmony" element={<HarmonyPage />} />

        {/* AI & Feature Quick Links */}
        <Route path="/ai" element={<AIDesignerPage />} />
        <Route path="/ai-designer" element={<AIDesignerPage />} />
        <Route path="/chat" element={<AIDesignerPage />} />
        <Route path="/vastu" element={<VastuIntelligencePage />} />
        <Route path="/harmony" element={<HarmonyPage />} />
        <Route path="/gallery" element={<DesignGalleryPage />} />
        <Route path="/images/upload" element={<UploadImagesPage />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="/reports" element={<ReportPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={<SettingsPage />} />
      </Route>

      {/* 404 Catch-all */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;