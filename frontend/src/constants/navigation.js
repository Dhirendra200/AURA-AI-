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

  // Temporary placeholders
  {
    title: "AI Workspace",
    path: "/dashboard",
    icon: Sparkles,
  },
  {
    title: "Reports",
    path: "/dashboard",
    icon: FileText,
  },
  {
    title: "Profile",
    path: "/dashboard",
    icon: User,
  },
  {
    title: "Settings",
    path: "/dashboard",
    icon: Settings,
  },
];