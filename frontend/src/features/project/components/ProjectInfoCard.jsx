import {
  Calendar,
  IndianRupee,
  Home,
  Palette,
} from "lucide-react";

import { format } from "date-fns";

const ProjectInfoCard = ({
  project,
}) => {
  return (
    <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm">

      <h2 className="mb-6 text-xl font-serif text-gray-900">
        Project Information
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <InfoItem
          icon={IndianRupee}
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

    <div className="rounded-2xl bg-[#556B42]/10 p-3.5 text-[#556B42]">

      <Icon size={20} />

    </div>

    <div>

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="font-medium text-gray-900">
        {value}
      </p>

    </div>

  </div>
);

export default ProjectInfoCard;