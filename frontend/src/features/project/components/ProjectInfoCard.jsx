import {
  Calendar,
  DollarSign,
  Home,
  Palette,
} from "lucide-react";

import { format } from "date-fns";

const ProjectInfoCard = ({
  project,
}) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

      <h2 className="mb-6 text-xl font-semibold text-white">
        Project Information
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <InfoItem
          icon={DollarSign}
          label="Budget"
          value={`₹ ${project.budget}`}
        />

        <InfoItem
          icon={Palette}
          label="Interior Style"
          value={project.interiorStyle}
        />

        <InfoItem
          icon={Home}
          label="Rooms"
          value={project.roomCount}
        />

        <InfoItem
          icon={Calendar}
          label="Created"
          value={
            project.createdAt
              ? format(
                  new Date(project.createdAt),
                  "dd MMM yyyy",
                )
              : "-"
          }
        />

      </div>
    </div>
  );
};

const InfoItem = ({
  icon: Icon,
  label,
  value,
}) => (
  <div className="flex items-center gap-4">

    <div className="rounded-xl bg-indigo-500/15 p-3">

      <Icon
        size={20}
        className="text-indigo-400"
      />

    </div>

    <div>

      <p className="text-sm text-gray-400">
        {label}
      </p>

      <p className="font-medium text-white">
        {value}
      </p>

    </div>

  </div>
);

export default ProjectInfoCard;
