import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { 
  FolderKanban, 
  Sparkles, 
  FileText, 
  DoorOpen, 
  Plus, 
  ArrowRight, 
  Bell, 
  Settings as SettingsIcon, 
  Search,
  LayoutDashboard,
  Compass,
  Activity,
  Image as ImageIcon,
  MessageSquare,
  Upload
} from "lucide-react";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch real projects from backend API using your project routes
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/projects", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (res.ok) {
          setProjects(data.projects || data);
        }
      } catch (err) {
        console.error("Failed to fetch projects", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Quick Actions Configuration matching requested texts and light theme styling
  const quickActions = [
    {
      title: "New Project",
      subtitle: "Create a new interior project",
      icon: Plus,
      bg: "bg-gradient-to-br from-purple-500 to-indigo-600",
      path: "/projects/create",
    },
    {
      title: "Upload Room",
      subtitle: "Upload room images",
      icon: Upload,
      bg: "bg-gradient-to-br from-emerald-500 to-green-600",
      path: "/rooms/upload",
    },
    {
      title: "AI Analysis",
      subtitle: "Analyze your room",
      icon: Sparkles,
      bg: "bg-gradient-to-br from-amber-500 to-orange-600",
      path: "/ai",
    },
    {
      title: "Generate Report",
      subtitle: "Download PDF report",
      icon: FileText,
      bg: "bg-gradient-to-br from-rose-500 to-pink-600",
      path: "/reports",
    },
  ];

  // Activity Timeline items
  const activities = [
    {
      title: "Project Created",
      description: "Modern Apartment Interior",
      time: "5 minutes ago",
      icon: FolderKanban,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Room Uploaded",
      description: "Living Room Image",
      time: "15 minutes ago",
      icon: Upload,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "AI Analysis Completed",
      description: "Detected Modern Interior Style",
      time: "35 minutes ago",
      icon: Sparkles,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Report Generated",
      description: "Downloaded Harmony Report",
      time: "1 hour ago",
      icon: FileText,
      color: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDFBF7] text-gray-800 font-sans">
      
      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 border-r border-gray-200 bg-white p-6 flex flex-col justify-between hidden lg:flex">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 5C20 5 12 15 12 22C12 26.4183 15.5817 30 20 30C24.4183 30 28 26.4183 28 22C28 15 20 5 20 5Z" stroke="#B8945A" strokeWidth="1.5"/>
              <path d="M12 22C12 22 5 20 5 15C5 10 12 10 12 10C12 10 12 15 12 22Z" stroke="#B8945A" strokeWidth="1.5"/>
              <path d="M28 22C28 22 35 20 35 15C35 10 28 10 28 10C28 10 28 15 28 22Z" stroke="#B8945A" strokeWidth="1.5"/>
            </svg>
            <span className="text-2xl font-serif tracking-widest text-black">AURA</span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            <button className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl bg-[#556B42]/10 text-[#556B42] font-medium transition">
              <LayoutDashboard size={20} /> Dashboard
            </button>
            <button onClick={() => navigate('/projects')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
              <FolderKanban size={20} /> My Projects
            </button>
            <button onClick={() => navigate('/ai')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
              <Sparkles size={20} /> AI Designer
            </button>
            <button onClick={() => navigate('/vastu')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
              <Compass size={20} /> Vastu Intelligence
            </button>
            <button onClick={() => navigate('/harmony')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
              <Activity size={20} /> Harmony Score
            </button>
            <button onClick={() => navigate('/gallery')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
              <ImageIcon size={20} /> Design Gallery
            </button>
            <button onClick={() => navigate('/reports')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
              <FileText size={20} /> Reports
            </button>
            <button onClick={() => navigate('/chat')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
              <MessageSquare size={20} /> AI Chat Assistant
            </button>
          </nav>
        </div>

        {/* Bottom Settings */}
        <div>
          <button onClick={() => navigate('/settings')} className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition">
            <SettingsIcon size={20} /> Settings
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT WRAPPER ================= */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Top Navbar */}
        <header className="h-20 border-b border-gray-200 bg-white px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 w-96">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[#556B42]"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <button className="relative p-2 rounded-full hover:bg-gray-100 text-gray-600 transition">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500"></span>
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition">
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

        {/* Dashboard Body */}
        <div className="p-8 space-y-8 flex-1">
          
          {/* Welcome Banner */}
          <div className="flex flex-col">
            <h1 className="text-3xl font-serif text-gray-900">
              Good Morning, {user?.fullName?.split(" ")[0] || "Riya"} 🌸
            </h1>
            <p className="text-gray-500 mt-1">
              Let's create a beautiful & harmonious space today!
            </p>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            
            {/* Active Projects */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Active Projects</p>
                <h3 className="text-3xl font-bold mt-2 text-gray-900">{projects.length || 12}</h3>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500">
                <FolderKanban size={26} />
              </div>
            </div>

            {/* Harmony Score */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Harmony Score</p>
                <div className="flex items-center gap-3 mt-2">
                  <h3 className="text-3xl font-bold text-gray-900">89%</h3>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold">
                    Excellent
                  </span>
                </div>
              </div>
              <div className="relative h-14 w-14 flex items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 font-bold">
                89
              </div>
            </div>

            {/* Rooms Analyzed */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Rooms Analyzed</p>
                <h3 className="text-3xl font-bold mt-2 text-gray-900">24</h3>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                <DoorOpen size={26} />
              </div>
            </div>

            {/* Reports Generated */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Reports Generated</p>
                <h3 className="text-3xl font-bold mt-2 text-gray-900">8</h3>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500">
                <FileText size={26} />
              </div>
            </div>

          </div>

          {/* Main Grid: Left Side (Quick Actions & Recent Projects) & Right Side (Activity Timeline & Tip) */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* Left Column (Span 2): Quick Actions & Recent Projects */}
            <div className="xl:col-span-2 space-y-8">
              
              {/* Quick Actions Section */}
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Quick Actions</h2>
                  <p className="text-sm text-gray-500 mt-1">Start your next AI-powered design task.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {quickActions.map((action, idx) => {
                    const ActionIcon = action.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => navigate(action.path)}
                        className={`rounded-2xl ${action.bg} p-6 text-left text-white shadow-md transition transform hover:-translate-y-1 flex flex-col justify-between`}
                      >
                        <div className="flex items-center justify-between mb-6">
                          <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <ActionIcon size={24} />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">{action.title}</h3>
                          <p className="text-xs text-white/80 mt-1">{action.subtitle}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Recent Projects Section */}
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Recent Projects</h2>
                    <p className="text-sm text-gray-500 mt-1">Continue working on your latest designs.</p>
                  </div>
                  <button 
                    onClick={() => navigate('/projects')}
                    className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl bg-gray-50 transition"
                  >
                    View All <ArrowRight size={14} />
                  </button>
                </div>

                {loading ? (
                  <div className="py-12 text-center text-gray-400">Loading projects...</div>
                ) : projects.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 py-16 bg-gray-50/50">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#556B42]/10 text-[#556B42]">
                      <FolderKanban size={30} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">No Projects Yet</h3>
                    <p className="mt-2 max-w-sm text-center text-xs text-gray-500">
                      Create your first AI interior project and start transforming your ideas into reality.
                    </p>
                    <button
                      onClick={() => navigate('/projects/create')}
                      className="mt-6 flex items-center gap-2 rounded-xl bg-[#556B42] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#4A5D34]"
                    >
                      <Plus size={16} /> Create Project
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {projects.slice(0, 3).map((project) => (
                      <div 
                        key={project._id}
                        onClick={() => navigate(`/projects/${project._id}`)}
                        className="group cursor-pointer rounded-2xl border border-gray-100 bg-gray-50/50 p-3 hover:shadow-md transition"
                      >
                        <div className="h-40 w-full rounded-xl overflow-hidden mb-3 bg-gray-200">
                          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80" alt="Project" className="h-full w-full object-cover group-hover:scale-105 transition duration-300" />
                        </div>
                        <h3 className="font-semibold text-gray-900 truncate">{project.projectName}</h3>
                        <p className="text-xs text-gray-500 mt-1">{project.roomCount || 1} Rooms • ₹ {project.budget}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Right Column: Activity Timeline & Today's Tip */}
            <div className="space-y-8">
              
              {/* Activity Timeline Section */}
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Activity Timeline</h2>
                  <p className="text-sm text-gray-500 mt-1">Track everything you've done in AURA.</p>
                </div>

                <div className="space-y-5">
                  {activities.map((act, index) => {
                    const ActIcon = act.icon;
                    return (
                      <div key={index} className="relative flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-full ${act.color}`}>
                            <ActIcon size={16} />
                          </div>
                          {index !== activities.length - 1 && (
                            <div className="mt-2 h-full w-px bg-gray-100" />
                          )}
                        </div>
                        <div className="flex-1 rounded-2xl border border-gray-100 bg-gray-50/50 p-4">
                          <h3 className="font-semibold text-sm text-gray-900">{act.title}</h3>
                          <p className="mt-1 text-xs text-gray-500">{act.description}</p>
                          <span className="mt-2 block text-[10px] text-gray-400">{act.time}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Today's Tip Card */}
              <div className="bg-gradient-to-br from-[#F5F2EB] to-[#EBE4D8] p-6 rounded-3xl border border-[#E4DCCE] flex flex-col justify-between relative overflow-hidden">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Today's Tip</h3>
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                    Ensure your living room receives ample natural light from the east or north for positive energy.
                  </p>
                </div>

                <div className="pt-6 flex items-center justify-between">
                  <button 
                    onClick={() => navigate('/vastu')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#556B42] hover:underline"
                  >
                    View Vastu Tips <ArrowRight size={16} />
                  </button>
                  <div className="absolute -bottom-4 -right-4 opacity-20 pointer-events-none">
                    <Compass size={100} className="text-[#556B42]" />
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </main>

    </div>
  );
};

export default DashboardPage;