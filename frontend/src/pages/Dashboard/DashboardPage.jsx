import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  FolderKanban,
  Sparkles,
  FileText,
  DoorOpen,
  Plus,
  ArrowRight,
  Compass,
  Upload,
} from "lucide-react";
import toast from "react-hot-toast";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalRoomsCount, setTotalRoomsCount] = useState(0);
  const [totalReportsCount, setTotalReportsCount] = useState(0);
  const [averageHarmonyScore, setAverageHarmonyScore] = useState(0);

  // Fetch real user projects and aggregate dynamic statistics from backend API
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get("/projects");
        const userProjects = res.data.projects || res.data || [];
        setProjects(userProjects);

        let roomCount = 0;
        let reportCount = 0;
        let harmonySum = 0;
        let harmonyCount = 0;

        for (const proj of userProjects) {
          try {
            const roomRes = await api.get(`/rooms/project/${proj._id}`);
            const rooms = roomRes.data.rooms || roomRes.data || [];
            roomCount += rooms.length;

            rooms.forEach((r) => {
              if (r.report || r.analysis) reportCount++;
              if (r.harmonyScore || r.overallHarmony) {
                harmonySum += (r.harmonyScore || r.overallHarmony);
                harmonyCount++;
              }
            });
          } catch (e) {}
        }

        setTotalRoomsCount(roomCount);
        setTotalReportsCount(reportCount);
        setAverageHarmonyScore(harmonyCount > 0 ? Math.round(harmonySum / harmonyCount) : 0);
      } catch (err) {
        console.error("Failed to fetch dashboard statistics", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const handleQuickAction = async (action) => {
    if (action.actionId === "new-project") {
      navigate("/projects/new");
      return;
    }

    if (action.actionId === "ai-analysis") {
      navigate("/ai");
      return;
    }

    if (action.actionId === "upload-room") {
      if (!projects || projects.length === 0) {
        toast.error("Please create a project first before uploading room images.");
        navigate("/projects/new");
        return;
      }
      try {
        const latestProj = projects[0];
        const res = await api.get(`/rooms/project/${latestProj._id}`);
        const rooms = res.data.rooms || res.data;
        if (rooms && rooms.length > 0) {
          navigate(`/rooms/${rooms[0]._id}/upload`);
        } else {
          toast.error("Please add a room to your project first to upload images.");
          navigate(`/projects/${latestProj._id}/rooms/create`);
        }
      } catch (e) {
        toast.error("Unable to load room for image upload.");
        navigate("/projects");
      }
      return;
    }

    if (action.actionId === "generate-report") {
      if (projects && projects.length > 0) {
        try {
          const latestProj = projects[0];
          const res = await api.get(`/rooms/project/${latestProj._id}`);
          const rooms = res.data.rooms || res.data;
          if (rooms && rooms.length > 0) {
            navigate(`/rooms/${rooms[0]._id}/report`);
            return;
          }
        } catch (e) {
          // Fallback to reports overview
        }
      }
      navigate("/reports");
    }
  };

  // Quick Actions Configuration matching requested texts and light theme styling
  const quickActions = [
    {
      actionId: "new-project",
      title: "New Project",
      subtitle: "Create a new interior project",
      icon: Plus,
      bg: "bg-gradient-to-br from-purple-500 to-indigo-600",
    },
    {
      actionId: "upload-room",
      title: "Upload Room",
      subtitle: "Upload room images",
      icon: Upload,
      bg: "bg-gradient-to-br from-emerald-500 to-green-600",
    },
    {
      actionId: "ai-analysis",
      title: "AI Analysis",
      subtitle: "Analyze your room",
      icon: Sparkles,
      bg: "bg-gradient-to-br from-amber-500 to-orange-600",
    },
    {
      actionId: "generate-report",
      title: "Generate Report",
      subtitle: "Download PDF report",
      icon: FileText,
      bg: "bg-gradient-to-br from-rose-500 to-pink-600",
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
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Welcome Banner */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-serif text-gray-900">
            Good Morning, {user?.fullName?.split(" ")[0] || "User"} 🌸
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
              <p className="text-sm text-gray-500 font-medium">
                Active Projects
              </p>
              <h3 className="text-3xl font-bold mt-2 text-gray-900">
                {projects ? projects.length : 0}
              </h3>
            </div>
            <div className="h-14 w-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500">
              <FolderKanban size={26} />
            </div>
          </div>

          {/* Harmony Score */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Harmony Score
              </p>
              <div className="flex items-center gap-3 mt-2">
                <h3 className="text-3xl font-bold text-gray-900">
                  {averageHarmonyScore > 0 ? `${averageHarmonyScore}%` : "0%"}
                </h3>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  averageHarmonyScore >= 88 
                    ? "bg-emerald-50 text-emerald-600" 
                    : averageHarmonyScore >= 75 
                    ? "bg-amber-50 text-amber-600" 
                    : "bg-gray-100 text-gray-500"
                }`}>
                  {averageHarmonyScore >= 88 ? "Excellent" : averageHarmonyScore >= 75 ? "Good" : averageHarmonyScore > 0 ? "Average" : "Not Analyzed"}
                </span>
              </div>
            </div>
            <div className="relative h-14 w-14 flex items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 font-bold">
              {averageHarmonyScore}
            </div>
          </div>

          {/* Rooms Analyzed */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Rooms Analyzed
              </p>
              <h3 className="text-3xl font-bold mt-2 text-gray-900">
                {totalRoomsCount}
              </h3>
            </div>
            <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500">
              <DoorOpen size={26} />
            </div>
          </div>

          {/* Reports Generated */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Reports Generated
              </p>
              <h3 className="text-3xl font-bold mt-2 text-gray-900">
                {totalReportsCount}
              </h3>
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
                <h2 className="text-xl font-bold text-gray-900">
                  Quick Actions
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Start your next AI-powered design task.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {quickActions.map((action, idx) => {
                  const ActionIcon = action.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuickAction(action)}
                      className={`rounded-2xl ${action.bg} p-6 text-left text-white shadow-md transition transform hover:-translate-y-1 flex flex-col justify-between cursor-pointer`}
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center">
                          <ActionIcon size={24} />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{action.title}</h3>
                        <p className="text-xs text-white/80 mt-1">
                          {action.subtitle}
                        </p>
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
                  <h2 className="text-xl font-bold text-gray-900">
                    Recent Projects
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Continue working on your latest designs.
                  </p>
                </div>
                <button
                  onClick={() => navigate("/projects")}
                  className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl bg-gray-50 transition cursor-pointer"
                >
                  View All <ArrowRight size={14} />
                </button>
              </div>

              {loading ? (
                <div className="py-12 text-center text-gray-400">
                  Loading projects...
                </div>
              ) : projects.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 py-16 bg-gray-50/50">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#556B42]/10 text-[#556B42]">
                    <FolderKanban size={30} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    No Projects Yet
                  </h3>
                  <p className="mt-2 max-w-sm text-center text-xs text-gray-500">
                    Create your first AI interior project and start
                    transforming your ideas into reality.
                  </p>
                  <button
                    onClick={() => navigate("/projects/new")}
                    className="mt-6 flex items-center gap-2 rounded-xl bg-[#556B42] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#4A5D34] cursor-pointer"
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
                        <img
                          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80"
                          alt="Project"
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <h3 className="font-semibold text-gray-900 truncate">
                        {project.projectName}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {project.roomCount || 1} Rooms • ₹ {project.budget}
                      </p>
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
                <h2 className="text-xl font-bold text-gray-900">
                  Activity Timeline
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Track everything you've done in AURA.
                </p>
              </div>

              <div className="space-y-5">
                {activities.map((act, index) => {
                  const ActIcon = act.icon;
                  return (
                    <div key={index} className="relative flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full ${act.color}`}
                        >
                          <ActIcon size={16} />
                        </div>
                        {index !== activities.length - 1 && (
                          <div className="mt-2 h-full w-px bg-gray-100" />
                        )}
                      </div>
                      <div className="flex-1 rounded-2xl border border-gray-100 bg-gray-50/50 p-4">
                        <h3 className="font-semibold text-sm text-gray-900">
                          {act.title}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          {act.description}
                        </p>
                        <span className="mt-2 block text-[10px] text-gray-400">
                          {act.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Today's Tip Card */}
            <div className="bg-gradient-to-br from-[#F5F2EB] to-[#EBE4D8] p-6 rounded-3xl border border-[#E4DCCE] flex flex-col justify-between relative overflow-hidden">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Today's Tip
                </h3>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  Ensure your living room receives ample natural light from
                  the east or north for positive energy.
                </p>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <button
                  onClick={() => navigate("/vastu")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#556B42] hover:underline cursor-pointer"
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
    </DashboardLayout>
  );
};

export default DashboardPage;
