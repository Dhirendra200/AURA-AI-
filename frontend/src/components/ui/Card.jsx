import clsx from "clsx";

const Card = ({
  children,
  className = "",
  padding = "md",
  hover = false,
}) => {
  const paddings = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    xl: "p-10",
  };

  return (
    <div
      className={clsx(
        "w-full rounded-[var(--radius-lg)] border border-[var(--border)] backdrop-blur-xl transition-all duration-300",
        paddings[padding],
        hover && "hover:-translate-y-1 hover:shadow-2xl",
        className,
      )}
      style={{
        background: "var(--surface)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      {children}
    </div>
  );
};

export default Card;