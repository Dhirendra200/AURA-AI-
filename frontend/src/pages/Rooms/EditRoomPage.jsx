import { useEffect } from "react";
import { useParams } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";

import RoomForm from "../../features/room/components/RoomForm";
import useRooms from "../../features/room/hooks/useRooms";

import { Home } from "lucide-react";

const EditRoomPage = () => {
  const { roomId } = useParams();

  const {
    loading,
    error,
    selectedRoom,
    fetchRoom,
  } = useRooms();

  useEffect(() => {
    fetchRoom(roomId);
  }, [roomId, fetchRoom]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading Room..." />
      </DashboardLayout>
    );
  }

  if (error || !selectedRoom) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={Home}
          title="Room Not Found"
          description={
            error ||
            "Unable to load room."
          }
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-white">
            Edit Room
          </h1>

        </div>

        <RoomForm
          mode="edit"
          room={selectedRoom}
          projectId={
            selectedRoom.project
          }
        />

      </div>
    </DashboardLayout>
  );
};

export default EditRoomPage;