import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0B1120]">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="ml-64 flex min-h-screen flex-col">

        {/* Topbar */}

        <Topbar />

        {/* Page Content */}

        <main className="flex-1 p-8 overflow-x-hidden">
          {children}
        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;