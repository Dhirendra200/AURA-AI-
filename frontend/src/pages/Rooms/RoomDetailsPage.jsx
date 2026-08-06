import { useEffect } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";

import useRooms from "../../features/room/hooks/useRooms";

import {
  ArrowLeft,
  Home,
} from "lucide-react";

const RoomDetailsPage = () => {
  const navigate = useNavigate();

  const { roomId } = useParams();

  const {
    loading,
    error,
    selectedRoom,
    fetchRoom,
  } = useRooms();

  useEffect(() => {
    if (roomId) {
      fetchRoom(roomId);
    }
  }, [roomId, fetchRoom]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading Room..." />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={Home}
          title="Unable to Load Room"
          description={error}
          buttonText="Back"
          onAction={() => navigate(-1)}
        />
      </DashboardLayout>
    );
  }

  if (!selectedRoom) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={Home}
          title="Room Not Found"
          description="The requested room does not exist."
          buttonText="Back"
          onAction={() => navigate(-1)}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white"
      >
        <ArrowLeft size={18} />

        Back
      </button>

      <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

        <h1 className="text-4xl font-bold text-white">
          {selectedRoom.roomName}
        </h1>

        <p className="mt-3 text-gray-400">
          {selectedRoom.roomType}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>
            <p className="text-gray-400">
              Direction
            </p>

            <p className="mt-1 text-white">
              {selectedRoom.direction}
            </p>
          </div>

          <div>
            <p className="text-gray-400">
              Status
            </p>

            <p className="mt-1 text-white">
              {selectedRoom.status}
            </p>
          </div>

          <div>
            <p className="text-gray-400">
              Dimensions
            </p>

            <p className="mt-1 text-white">
              {selectedRoom.dimensions.length} ×{" "}
              {selectedRoom.dimensions.width} ×{" "}
              {selectedRoom.dimensions.height}
            </p>
          </div>

          <div>
            <p className="text-gray-400">
              Windows / Doors
            </p>

            <p className="mt-1 text-white">
              {selectedRoom.windows} /{" "}
              {selectedRoom.doors}
            </p>
          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default RoomDetailsPage;