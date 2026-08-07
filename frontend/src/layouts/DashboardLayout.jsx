import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  FolderKanban, 
  Sparkles, 
  FileText, 
  Settings as SettingsIcon, 
  Search,
  LayoutDashboard,
  Compass,
  Activity,
  Image as ImageIcon,
  MessageSquare,
  Bell
} from 'lucide-react';

const DashboardLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Projects", path: "/projects", icon: FolderKanban },
    { name: "AI Designer", path: "/ai", icon: Sparkles },
    { name: "Vastu Intelligence", path: "/vastu", icon: Compass },
    { name: "Harmony Score", path: "/harmony", icon: Activity },
    { name: "Design Gallery", path: "/gallery", icon: ImageIcon },
    { name: "Reports", path: "/reports", icon: FileText },
    { name: "AI Chat Assistant", path: "/chat", icon: MessageSquare },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDFBF7] text-gray-800 font-sans">
      
      {/* ================= CONSTANT SIDEBAR ================= */}
      <aside className="w-64 border-r border-[#EBE4D8] bg-white p-6 flex flex-col justify-between hidden lg:flex shrink-0">
        <div>
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 mb-10 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 5C20 5 12 15 12 22C12 26.4183 15.5817 30 20 30C24.4183 30 28 26.4183 28 22C28 15 20 5 20 5Z" stroke="#B8945A" strokeWidth="1.5"/>
              <path d="M12 22C12 22 5 20 5 15C5 10 12 10 12 10C12 10 12 15 12 22Z" stroke="#B8945A" strokeWidth="1.5"/>
              <path d="M28 22C28 22 35 20 35 15C35 10 28 10 28 10C28 10 28 15 28 22Z" stroke="#B8945A" strokeWidth="1.5"/>
            </svg>
            <div>
              <span className="text-2xl font-serif tracking-widest text-black">AURA</span>
              <p className="text-[9px] text-gray-500">AI Interior Planner</p>
            </div>
          </div>

          {/* Navigation Links with Active Highlighting */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-medium transition ${
                    isActive
                      ? "bg-[#556B42]/10 text-[#556B42]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={18} /> {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Settings Link */}
        <div>
          <button 
            onClick={() => navigate('/settings')} 
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-medium transition ${
              location.pathname === '/settings' ? "bg-[#556B42]/10 text-[#556B42]" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <SettingsIcon size={18} /> Settings
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT WRAPPER ================= */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#FDFBF7]">
        
        {/* Top Navbar */}
        <header className="h-20 border-b border-[#EBE4D8] bg-white px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4 w-96">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search projects, rooms..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#556B42]"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <button className="relative p-2 rounded-full hover:bg-gray-100 text-gray-600 transition">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500"></span>
            </button>
            <button onClick={() => navigate('/settings')} className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition">
              <SettingsIcon size={20} />
            </button>
            <div className="flex items-center gap-3 pl-2 border-l border-gray-200">
              <div className="h-10 w-10 rounded-full bg-[#556B42]/20 flex items-center overflow-hidden font-semibold text-[#556B42]">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
                  alt="Profile" 
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Viewport */}
        <div className="p-8 flex-1 overflow-y-auto bg-[#FDFBF7]">
          {children}
        </div>

      </main>

    </div>
  );
};

export default DashboardLayout;