import { Sparkles } from "lucide-react";

const Logo = ({
  size = "lg",
}) => {

  const sizes = {
    sm: {
      icon: 20,
      title: "text-2xl",
      subtitle: "text-xs",
    },

    md: {
      icon: 28,
      title: "text-3xl",
      subtitle: "text-sm",
    },

    lg: {
      icon: 36,
      title: "text-5xl",
      subtitle: "text-base",
    },
  };

  const current = sizes[size];

  return (
    <div className="flex flex-col items-center">

      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 shadow-lg">

        <Sparkles size={current.icon} />

      </div>

      <h1
        className={`font-bold tracking-wide ${current.title}`}
      >
        AURA
      </h1>

      <p
        className={`mt-2 text-center text-gray-400 ${current.subtitle}`}
      >
        AI Powered Interior Intelligence
      </p>

    </div>
  );
};

export default Logo;