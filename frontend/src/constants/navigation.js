import {
  LayoutDashboard,
  FolderKanban,
  DoorOpen,
  Sparkles,
  FileText,
  User,
  Settings,
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Projects",
    path: "/projects",
    icon: FolderKanban,
  },

  // Temporary until room listing is connected
  {
    title: "Rooms",
    path: "/projects",
    icon: DoorOpen,
  },

  {
    title: "AI Workspace",
    path: "/ai",
    icon: Sparkles,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: FileText,
  },
  {
    title: "Profile",
    path: "/settings",
    icon: User,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];