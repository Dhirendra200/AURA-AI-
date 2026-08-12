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
      <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#556B42] border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-serif font-medium text-gray-600">Loading AURA...</span>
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