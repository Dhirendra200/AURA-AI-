import clsx from "clsx";

const Skeleton = ({
  className = "",
  rounded = "xl",
}) => {
  const roundedClasses = {
    none: "",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    full: "rounded-full",
  };

  return (
    <div
      className={clsx(
        "animate-pulse bg-white/10",
        roundedClasses[rounded],
        className,
      )}
    />
  );
};

export default Skeleton;
