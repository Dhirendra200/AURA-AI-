import clsx from "clsx";

const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  onClick,
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60";

  const variants = {
    primary:
      "bg-indigo-600 hover:bg-indigo-700 text-white",

    secondary:
      "bg-gray-800 hover:bg-gray-700 text-white",

    outline:
      "border border-indigo-600 text-indigo-400 hover:bg-indigo-600 hover:text-white",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",

    ghost:
      "bg-transparent hover:bg-gray-800 text-gray-300",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",

    md: "px-5 py-3 text-base",

    lg: "px-6 py-4 text-lg",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
    >
      {loading ? (
        <span className="animate-pulse">
          Loading...
        </span>
      ) : (
        <>
          {leftIcon && (
            <span className="mr-2">
              {leftIcon}
            </span>
          )}

          {children}

          {rightIcon && (
            <span className="ml-2">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
};

export default Button;