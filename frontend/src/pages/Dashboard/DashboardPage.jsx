import {
  DoorOpen,
  FileText,
  FolderKanban,
  Sparkles,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";

import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatsCard from "../../components/dashboard/StatsCard";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentProjects from "../../components/dashboard/RecentProjects";
import ActivityTimeline from "../../components/dashboard/ActivityTimeline";

const DashboardPage = () => {
  // ==========================================
  // Temporary Demo Data
  // ==========================================

  const stats = [
    {
      title: "Projects",
      value: 12,
      subtitle: "Active Projects",
      trend: "+18%",
      color: "indigo",
      icon: FolderKanban,
    },
    {
      title: "Rooms",
      value: 36,
      subtitle: "Designed Rooms",
      trend: "+10%",
      color: "emerald",
      icon: DoorOpen,
    },
    {
      title: "AI Analysis",
      value: 82,
      subtitle: "Completed",
      trend: "+27%",
      color: "amber",
      icon: Sparkles,
    },
    {
      title: "Reports",
      value: 19,
      subtitle: "Generated",
      trend: "+9%",
      color: "rose",
      icon: FileText,
    },
  ];

  const activities = [
    {
      type: "project",
      title: "Project Created",
      description: "Modern Apartment Interior",
      time: "5 minutes ago",
    },
    {
      type: "upload",
      title: "Room Uploaded",
      description: "Living Room Image",
      time: "15 minutes ago",
    },
    {
      type: "analysis",
      title: "AI Analysis Completed",
      description: "Detected Modern Interior Style",
      time: "35 minutes ago",
    },
    {
      type: "report",
      title: "Report Generated",
      description: "Downloaded Harmony Report",
      time: "1 hour ago",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Welcome */}

        <WelcomeBanner />

        {/* Statistics */}

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => (
            <StatsCard
              key={item.title}
              {...item}
            />
          ))}

        </section>

        {/* Main Content */}

        <section className="grid gap-8 xl:grid-cols-3">

          {/* Left */}

          <div className="space-y-8 xl:col-span-2">

            <QuickActions />

            <RecentProjects
              projects={[]}
            />

          </div>

          {/* Right */}

          <ActivityTimeline
            activities={activities}
          />

        </section>

      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;