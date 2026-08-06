import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";

const AuthLayout = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-10">

      {/* Background Glow */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-[-140px] top-[-140px] h-96 w-96 rounded-full bg-indigo-600/20 blur-[140px]" />

        <div className="absolute bottom-[-180px] right-[-180px] h-[28rem] w-[28rem] rounded-full bg-violet-600/20 blur-[160px]" />

      </div>

      {/* Grid Pattern */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Auth Card */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.45,
          ease: "easeOut",
        }}
        className="relative z-10 w-full max-w-md"
      >
        <Outlet />
      </motion.div>

    </main>
  );
};

export default AuthLayout;