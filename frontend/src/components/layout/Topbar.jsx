import { Bell, Menu, Search } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Logo from "../common/Logo";

const Topbar = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#0D1323]/80 px-8 backdrop-blur-xl">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <button className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white lg:hidden">
          <Menu size={22} />
        </button>

        {/* Mobile Brand / Logo (Shows only on small screens when Sidebar is hidden) */}
        <Link to="/dashboard" className="flex items-center gap-3 lg:hidden">
          <img
            src="/logo.png"
            alt="AURA Logo"
            className="h-10 w-10 object-contain"
          />
          <span className="text-2xl font-serif tracking-widest text-white">
            AURA
          </span>
        </Link>

        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search projects, rooms..."
            className="w-80 rounded-xl border border-white/10 bg-[#111827] py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Notifications */}
        <button className="relative rounded-xl p-3 text-gray-400 transition hover:bg-white/10 hover:text-white">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">
            {user?.fullName
              ? user.fullName.charAt(0).toUpperCase()
              : "A"}
          </div>

          <div className="hidden md:block">
            <p className="text-sm font-semibold text-white">
              {user?.fullName || "Aura User"}
            </p>
            <p className="text-xs text-gray-400">
              Welcome back 👋
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;