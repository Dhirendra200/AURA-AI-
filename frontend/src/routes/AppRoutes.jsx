import { Routes, Route, Navigate } from "react-router-dom";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import LoginPage from "../pages/Login/LoginPage";
import RegisterPage from "../pages/Register/RegisterPage";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import ProjectsPage from "../pages/Projects/ProjectsPage";
import CreateProjectPage from "../pages/Projects/CreateProjectPage";
import ProjectDetailsPage from "../pages/Projects/ProjectDetailsPage";
import EditProjectPage from "../pages/Projects/EditProjectPage";
import RoomsPage from "../pages/Rooms/RoomsPage";
import CreateRoomPage from "../pages/Rooms/CreateRoomPage";
import RoomDetailsPage from "../pages/Rooms/RoomDetailsPage";
import EditRoomPage from "../pages/Rooms/EditRoomPage";
import UploadImagesPage from "../pages/Images/UploadImagesPage";
import AnalysisPage from "../pages/Analysis/AnalysisPage";
import NotFoundPage from "../pages/NotFound/NotFoundPage";
import ReportPage from "../pages/Reports/ReportPage";
import LandingPage from "../pages/Landing/LandingPage";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Landing Page as the public root home page */}
      <Route path="/" element={<LandingPage />} />


      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route path="/rooms/:roomId/report" element={<ReportPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/create" element={<CreateProjectPage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />
        <Route path="/projects/:projectId/edit" element={<EditProjectPage />} />
        <Route path="/projects/:projectId/rooms" element={<RoomsPage />} />
        <Route path="/projects/:projectId/rooms/create" element={<CreateRoomPage />} />
        <Route path="/rooms/:roomId" element={<RoomDetailsPage />} />
        <Route path="/rooms/:roomId/edit" element={<EditRoomPage />} />
        <Route path="/rooms/:roomId/images" element={<UploadImagesPage />} />
        <Route path="/rooms/:roomId/analysis" element={<AnalysisPage />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;