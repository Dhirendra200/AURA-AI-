import Skeleton from "../ui/Skeleton";

const DashboardSkeleton = () => {
  return (
    <div className="space-y-8">

      {/* Welcome Banner */}

      <Skeleton className="h-48 w-full rounded-3xl" />

      {/* Stats */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {[...Array(4)].map((_, index) => (
          <Skeleton
            key={index}
            className="h-36 w-full rounded-3xl"
          />
        ))}

      </div>

      {/* Content */}

      <div className="grid gap-8 xl:grid-cols-3">

        <div className="space-y-8 xl:col-span-2">

          <Skeleton className="h-72 w-full rounded-3xl" />

          <Skeleton className="h-96 w-full rounded-3xl" />

        </div>

        <Skeleton className="h-[700px] w-full rounded-3xl" />

      </div>

    </div>
  );
};

export default DashboardSkeleton;