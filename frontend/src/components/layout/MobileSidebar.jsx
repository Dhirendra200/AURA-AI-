import { motion, AnimatePresence } from "framer-motion";
import { LogOut, X } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import Logo from "../common/Logo";
import NavItem from "./NavItem";

import { SIDEBAR_ITEMS } from "../../constants/navigation";
import { logout } from "../../features/auth/slice/authSlice";

const MobileSidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          />

          {/* Sliding Sidebar */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-white/10 bg-[#0D1323] lg:hidden"
          >
            {/* ====================================== */}
            {/* Brand Header & Close Button */}
            {/* ====================================== */}
            <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
              <Link to="/dashboard" className="flex items-center gap-3" onClick={onClose}>
                <img
                  src="/logo.png"
                  alt="AURA Logo"
                  className="h-10 w-10 object-contain"
                />
                <span className="text-2xl font-serif tracking-widest text-white">
                  AURA
                </span>
              </Link>
              
              <button 
                onClick={onClose}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            {/* ====================================== */}
            {/* Navigation */}
            {/* ====================================== */}
            <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
              {SIDEBAR_ITEMS.map((item) => (
                <div key={item.path} onClick={onClose}>
                  <NavItem item={item} />
                </div>
              ))}
            </nav>

            {/* ====================================== */}
            {/* Logout */}
            {/* ====================================== */}
            <div className="border-t border-white/10 p-4">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition-all duration-300 hover:bg-red-500 hover:text-white"
              >
                <LogOut size={20} />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;