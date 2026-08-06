import clsx from "clsx";

const Loader = ({
  size = "md",
  fullScreen = false,
  text = "Loading...",
}) => {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
    xl: "h-16 w-16 border-4",
  };

  const spinner = (
    <div className="flex flex-col items-center gap-4">
      <div
        className={clsx(
          "animate-spin rounded-full border-indigo-500 border-t-transparent",
          sizes[size],
        )}
      />

      {text && (
        <p className="text-sm text-gray-400">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-10">
      {spinner}
    </div>
  );
};

export default Loader;