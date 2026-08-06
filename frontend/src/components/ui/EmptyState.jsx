import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const EmptyState = ({
  icon: Icon,
  title,
  description,
  buttonText,
  onAction,
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
      }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-[#111827] px-8 py-20 text-center"
    >
      {/* Icon */}

      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-indigo-500/10">

        {Icon && (
          <Icon
            size={42}
            className="text-indigo-400"
          />
        )}

      </div>

      {/* Title */}

      <h2 className="text-2xl font-bold text-white">
        {title}
      </h2>

      {/* Description */}

      <p className="mt-4 max-w-md text-gray-400">
        {description}
      </p>

      {/* Button */}

      {buttonText && onAction && (
        <button
          onClick={onAction}
          className="mt-8 flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />

          {buttonText}
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;