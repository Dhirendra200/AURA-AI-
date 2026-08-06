import { useEffect } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  Plus,
  Home,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";

import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";

import useRooms from "../../features/room/hooks/useRooms";

import RoomGrid from "../../features/room/components/RoomGrid";

const RoomsPage = () => {
  const navigate = useNavigate();

  const { projectId } = useParams();

  const {
    rooms,
    loading,
    error,
    fetchRooms,
  } = useRooms();

  useEffect(() => {
    fetchRooms(projectId);
  }, [fetchRooms, projectId]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading Rooms..." />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={Home}
          title="Unable to load rooms"
          description={error}
        />
      </DashboardLayout>
    );
  }

  if (!rooms.length) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={Home}
          title="No Rooms Found"
          description="Create your first room."
          buttonText="Create Room"
          onAction={() =>
            navigate(
              `/projects/${projectId}/rooms/create`
            )
          }
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold text-white">
            Rooms
          </h1>

          <p className="mt-2 text-gray-400">
            Manage your project rooms.
          </p>

        </div>

        <button
          onClick={() =>
            navigate(
              `/projects/${projectId}/rooms/create`
            )
          }
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
        >
          <Plus size={18} />

          Create Room
        </button>

      </div>

      <RoomGrid
        rooms={rooms}
      />

    </DashboardLayout>
  );
};

export default RoomsPage;