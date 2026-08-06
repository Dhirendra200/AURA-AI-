import { Sparkles } from "lucide-react";
import { useSelector } from "react-redux";
import { format } from "date-fns";
import { motion } from "framer-motion";

const WelcomeBanner = () => {
  const { user } = useSelector((state) => state.auth);

  const today = format(new Date(), "EEEE, dd MMMM yyyy");

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8"
    >
      {/* Glow */}

      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Left */}

        <div>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white">

            <Sparkles size={16} />

            AI Interior Intelligence

          </div>

          <h1 className="text-4xl font-bold text-white">

            Welcome back,
            {" "}
            {user?.fullName || "Designer"} 👋

          </h1>

          <p className="mt-4 max-w-2xl text-white/80">

            Continue designing beautiful interiors with AI,
            generate reports, discover color palettes,
            and transform your ideas into reality.

          </p>

        </div>

        {/* Right */}

        <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl">

          <p className="text-sm text-white/70">
            Today
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            {today}
          </h3>

        </div>

      </div>

    </motion.section>
  );
};

export default WelcomeBanner;