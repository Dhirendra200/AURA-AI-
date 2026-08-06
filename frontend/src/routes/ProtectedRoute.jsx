import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {
  const {
    isAuthenticated,
    loading,
  } = useSelector((state) => state.auth);

  // ==========================================
  // Loading State
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
        <div className="text-lg font-medium text-[var(--text-secondary)]">
          Loading...
        </div>
      </div>
    );
  }

  // ==========================================
  // Not Authenticated
  // ==========================================

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // ==========================================
  // Authenticated
  // ==========================================

  return <Outlet />;
};

export default ProtectedRoute;