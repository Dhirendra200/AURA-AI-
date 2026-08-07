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
      className="flex flex-col items-center justify-center rounded-3xl border border-[#EBE4D8] bg-white px-8 py-20 text-center shadow-sm"
    >
      {/* Icon */}

      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#556B42]/10">

        {Icon && (
          <Icon
            size={42}
            className="text-[#556B42]"
          />
        )}

      </div>

      {/* Title */}

      <h2 className="text-3xl font-serif text-gray-900">
        {title}
      </h2>

      {/* Description */}

      <p className="mt-3 max-w-md text-sm text-gray-500">
        {description}
      </p>

      {/* Button */}

      {buttonText && onAction && (
        <button
          onClick={onAction}
          className="mt-8 flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#4A5D34] shadow-md shadow-[#556B42]/10"
        >
          <Plus size={18} />

          {buttonText}
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;