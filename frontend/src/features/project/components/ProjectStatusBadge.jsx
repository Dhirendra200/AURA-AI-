import clsx from "clsx";

const statusStyles = {
  Draft: "bg-gray-500/15 text-gray-300 border-gray-500/30",
  "In Progress":
    "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Completed:
    "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Archived:
    "bg-red-500/15 text-red-300 border-red-500/30",
};

const ProjectStatusBadge = ({
  status = "Draft",
}) => {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium",
        statusStyles[status] ||
          statusStyles.Draft,
      )}
    >
      {status}
    </span>
  );
};

export default ProjectStatusBadge;