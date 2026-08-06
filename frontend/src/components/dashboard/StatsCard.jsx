import { motion } from "framer-motion";
import clsx from "clsx";

const StatsCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "indigo",
  trend,
}) => {
  const colors = {
    indigo: {
      icon: "bg-indigo-500/20 text-indigo-400",
      border: "hover:border-indigo-500/40",
    },
    emerald: {
      icon: "bg-emerald-500/20 text-emerald-400",
      border: "hover:border-emerald-500/40",
    },
    amber: {
      icon: "bg-amber-500/20 text-amber-400",
      border: "hover:border-amber-500/40",
    },
    rose: {
      icon: "bg-rose-500/20 text-rose-400",
      border: "hover:border-rose-500/40",
    },
  };

  const theme = colors[color] || colors.indigo;

  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className={clsx(
        "rounded-3xl border border-white/10 bg-[#111827] p-6 transition-all duration-300",
        theme.border,
      )}
    >
      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-400">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            {value}
          </h2>

        </div>

        <div
          className={clsx(
            "flex h-14 w-14 items-center justify-center rounded-2xl",
            theme.icon,
          )}
        >
          <Icon size={26} />
        </div>

      </div>

      {/* Footer */}

      <div className="mt-6 flex items-center justify-between">

        <p className="text-sm text-gray-500">
          {subtitle}
        </p>

        {trend && (
          <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">
            {trend}
          </span>
        )}

      </div>

    </motion.div>
  );
};

export default StatsCard;