import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/slice/authSlice';
import toast from 'react-hot-toast';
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
  Bell,
  X,
  LogOut
} from 'lucide-react';
import api from "../api/axios";

const SERVICES = [
  { type: "service", title: "AI Room Designer", subtitle: "Generate AI interior designs & prompts", path: "/ai", icon: "✨" },
  { type: "service", title: "Vastu Intelligence", subtitle: "Vastu Shastra compass & zone heatmaps", path: "/vastu", icon: "🧭" },
  { type: "service", title: "Harmony Score", subtitle: "Evaluate spatial balance, light & ventilation", path: "/harmony", icon: "📊" },
  { type: "service", title: "Design Gallery", subtitle: "Curated AI renders & saved design collection", path: "/gallery", icon: "🖼️" },
  { type: "service", title: "Smart Reports", subtitle: "Download PDF & view room blueprints", path: "/reports", icon: "📄" },
  { type: "service", title: "Profile & Settings", subtitle: "Update profile photo & design preferences", path: "/settings", icon: "⚙️" },
  { type: "service", title: "Create New Project", subtitle: "Start a new interior & Vastu project", path: "/projects/new", icon: "➕" },
  { type: "service", title: "My Projects", subtitle: "View all your active interior projects", path: "/projects", icon: "📁" },
];

const DashboardLayout = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [projectsList, setProjectsList] = useState([]);
  const [searchResults, setSearchResults] = useState({ projects: [], services: [] });

  // Session Notifications State
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(() => {
    try {
      const stored = sessionStorage.getItem("aura_session_notifications");
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return [
      {
        id: "notif-1",
        title: "Welcome to AURA AI",
        message: "Your AI Interior & Vastu Planner session is active.",
        time: "Just now",
        unread: true,
        icon: "✨",
      },
      {
        id: "notif-2",
        title: "Vastu Harmony Tip",
        message: "Keep the East & North-East zones clean and well-lit for optimal energy.",
        time: "10m ago",
        unread: true,
        icon: "🧭",
      },
      {
        id: "notif-3",
        title: "Design Gallery Ready",
        message: "Generate 8K room renders and save them to your workspace gallery.",
        time: "25m ago",
        unread: false,
        icon: "🖼️",
      },
    ];
  });

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, unread: false }));
    setNotifications(updated);
    try {
      sessionStorage.setItem("aura_session_notifications", JSON.stringify(updated));
    } catch (e) {}
  };

  const clearNotifications = () => {
    setNotifications([]);
    try {
      sessionStorage.setItem("aura_session_notifications", JSON.stringify([]));
    } catch (e) {}
  };

  // Fetch projects for search indexing
  useEffect(() => {
    api.get("/projects")
      .then((res) => {
        const list = res.data.projects || res.data || [];
        setProjectsList(list);
      })
      .catch(() => {});
  }, []);

  // Filter search items dynamically
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({ projects: [], services: [] });
      setSearchOpen(false);
      return;
    }

    const q = searchQuery.toLowerCase().trim();

    const matchedServices = SERVICES.filter(
      (s) => s.title.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q)
    );

    const matchedProjects = projectsList.filter(
      (p) =>
        (p.name || p.projectName || "").toLowerCase().includes(q) ||
        (p.interiorStyle || "").toLowerCase().includes(q)
    );

    setSearchResults({
      services: matchedServices,
      projects: matchedProjects,
    });
    setSearchOpen(true);
  }, [searchQuery, projectsList]);

  const handleSelectResult = (path) => {
    navigate(path);
    setSearchQuery("");
    setSearchOpen(false);
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Projects", path: "/projects", icon: FolderKanban },
    { name: "AI Designer", path: "/ai", icon: Sparkles },
    { name: "Vastu Intelligence", path: "/vastu", icon: Compass },
    { name: "Harmony Score", path: "/harmony", icon: Activity },
    { name: "Design Gallery", path: "/gallery", icon: ImageIcon },
    { name: "Reports", path: "/reports", icon: FileText },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDFBF7] text-gray-800 font-sans">
      
      {/* ================= CONSTANT SIDEBAR ================= */}
      <aside className="w-64 border-r border-[#EBE4D8] bg-white p-6 flex flex-col justify-between hidden lg:flex shrink-0">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <img
              src="/logo.png"
              alt="AURA Logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-2xl font-serif tracking-widest text-black">
              AURA
            </span>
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

        {/* Bottom Profile & Settings Link & Log Out Button */}
        <div className="space-y-1 pt-4 border-t border-[#EBE4D8]">
          <button 
            onClick={() => navigate('/settings')} 
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-medium transition cursor-pointer ${
              location.pathname === '/settings' || location.pathname === '/profile' ? "bg-[#556B42]/10 text-[#556B42]" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <SettingsIcon size={18} /> Profile & Settings
          </button>
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition cursor-pointer"
          >
            <LogOut size={18} /> Log Out
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT WRAPPER ================= */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#FDFBF7]">
        
        {/* Top Navbar */}
        <header className="h-20 border-b border-[#EBE4D8] bg-white px-8 flex items-center justify-between shrink-0 relative z-30">
          {/* Global Interactive Search Input & Dropdown */}
          <div className="flex items-center gap-4 w-96 relative">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setSearchOpen(true)}
                placeholder="Search projects, services..." 
                className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#556B42] focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  onClick={() => { setSearchQuery(""); setSearchOpen(false); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Floating Search Results Dropdown */}
            {searchOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#EBE4D8] rounded-2xl shadow-xl p-3 space-y-3 z-50 max-h-96 overflow-y-auto">
                {/* Services Matches */}
                {searchResults.services.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-3 block">
                      Services & Tools
                    </span>
                    {searchResults.services.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectResult(item.path)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-[#556B42]/10 transition group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-base">{item.icon}</span>
                          <div>
                            <span className="text-xs font-semibold text-gray-900 block group-hover:text-[#556B42]">
                              {item.title}
                            </span>
                            <span className="text-[10px] text-gray-500">{item.subtitle}</span>
                          </div>
                        </div>
                        <span className="text-xs text-[#556B42] font-semibold opacity-0 group-hover:opacity-100 transition">Go →</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Projects Matches */}
                {searchResults.projects.length > 0 && (
                  <div className="space-y-1 border-t border-gray-100 pt-2">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-3 block">
                      Recent Projects
                    </span>
                    {searchResults.projects.map((proj) => (
                      <button
                        key={proj._id}
                        onClick={() => handleSelectResult(`/projects/${proj._id}`)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-[#556B42]/10 transition group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-base">📁</span>
                          <div>
                            <span className="text-xs font-semibold text-gray-900 block group-hover:text-[#556B42]">
                              {proj.name || proj.projectName || "Project"}
                            </span>
                            <span className="text-[10px] text-gray-500">
                              {proj.interiorStyle || "Modern"} • {proj.rooms?.length || 0} rooms
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-[#556B42] font-semibold opacity-0 group-hover:opacity-100 transition">View →</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Empty Search State */}
                {searchResults.services.length === 0 && searchResults.projects.length === 0 && (
                  <div className="p-4 text-center text-xs text-gray-500">
                    No projects or services match "<strong className="text-gray-800">{searchQuery}</strong>".
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-5">
            {/* Session Notifications Panel */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-full hover:bg-gray-100 text-gray-600 transition cursor-pointer"
                title="Alert Notifications"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
                )}
              </button>

              {/* Floating Notification Dropdown Panel */}
              {notifOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-[#EBE4D8] rounded-2xl shadow-xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-gray-900 font-serif">Session Notifications</h3>
                      {unreadCount > 0 && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-[#556B42]/10 text-[#556B42] rounded-full">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px]">
                      {unreadCount > 0 && (
                        <button onClick={markAllRead} className="text-[#556B42] hover:underline font-semibold cursor-pointer">
                          Mark read
                        </button>
                      )}
                      {notifications.length > 0 && (
                        <button onClick={clearNotifications} className="text-gray-400 hover:text-rose-500 transition cursor-pointer">
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center text-xs text-gray-400">
                        No notifications for this session.
                      </div>
                    ) : (
                      notifications.map((item) => (
                        <div
                          key={item.id}
                          className={`p-3 rounded-xl border text-left transition flex items-start gap-3 ${
                            item.unread
                              ? "bg-[#FDFBF7] border-[#556B42]/30"
                              : "bg-white border-gray-100 opacity-80"
                          }`}
                        >
                          <span className="text-base leading-none pt-0.5">{item.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-gray-900 truncate">{item.title}</span>
                              <span className="text-[10px] text-gray-400 shrink-0">{item.time}</span>
                            </div>
                            <p className="text-[11px] text-gray-600 mt-0.5 leading-snug">{item.message}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button onClick={() => navigate('/settings')} className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition cursor-pointer" title="Profile & Settings">
              <SettingsIcon size={20} />
            </button>
            <button onClick={handleLogout} className="p-2 rounded-full hover:bg-rose-50 text-gray-600 hover:text-rose-600 transition cursor-pointer" title="Log Out">
              <LogOut size={20} />
            </button>
            <div className="flex items-center gap-3 pl-2 border-l border-gray-200 cursor-pointer" onClick={() => navigate('/settings')} title="View Profile & Settings">
              <div className="h-10 w-10 rounded-full bg-[#556B42]/15 border border-[#556B42]/20 flex items-center justify-center overflow-hidden font-semibold text-[#556B42]">
                {(user?.avatarUrl || localStorage.getItem(`aura_user_${user?._id || user?.id || "guest"}_avatar`)) ? (
                  <img 
                    src={user?.avatarUrl || localStorage.getItem(`aura_user_${user?._id || user?.id || "guest"}_avatar`)} 
                    alt={user?.fullName || "User"} 
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-serif">
                    {(user?.fullName || user?.email || "User").charAt(0).toUpperCase()}
                  </span>
                )}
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