import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import Logo from "../common/Logo";
import NavItem from "./NavItem";

import { SIDEBAR_ITEMS } from "../../constants/navigation";
import { logout } from "../../features/auth/slice/authSlice";

const Sidebar = () => {
  const d = useDispatch();
  const n = useNavigate();

  const hOut = () => {
    d(logout());
    n("/login");
  };

  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col border-r border-white/10 bg-[#0D1323]"
    >
      <div className="flex h-20 items-center justify-start border-b border-white/10 px-6">
        <Link to="/dashboard" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="AURA Logo"
            className="h-10 w-10 object-contain"
          />
          <span className="text-2xl font-serif tracking-widest text-white">
            AURA
          </span>
        </Link>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
        {SIDEBAR_ITEMS.map((i) => (
          <NavItem
            key={i.path}
            item={i}
          />
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <button
          onClick={hOut}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition-all duration-300 hover:bg-red-500 hover:text-white"
        >
          <LogOut size={20} />
          <span className="font-medium">
            Logout
          </span>
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;