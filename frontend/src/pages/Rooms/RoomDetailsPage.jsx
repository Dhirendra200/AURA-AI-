import { useEffect } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  Home,
  Image,
  Sparkles,
  FileText,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";

import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import Button from "../../components/ui/Button";

import useRooms from "../../features/room/hooks/useRooms";

import ImageUploader from "../../features/image/components/ImageUploader";
import ImageGallery from "../../features/image/components/ImageGallery";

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

  // ==========================================
  // Loading
  // ==========================================

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading room..." />
      </DashboardLayout>
    );
  }

  // ==========================================
  // Error
  // ==========================================

  if (error) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={Home}
          title="Unable to Load Room"
          description={error}
          buttonText="Go Back"
          onAction={() => navigate(-1)}
        />
      </DashboardLayout>
    );
  }

  // ==========================================
  // Room Not Found
  // ==========================================

  if (!selectedRoom) {
    return (
      <DashboardLayout>
        <EmptyState
          icon={Home}
          title="Room Not Found"
          description="The requested room does not exist."
          buttonText="Go Back"
          onAction={() => navigate(-1)}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      {/* ====================================== */}
      {/* Header */}
      {/* ====================================== */}

      <div className="mb-8 flex items-center justify-between">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="flex gap-3">

          <Button
            onClick={() =>
              navigate(`/rooms/${roomId}/analysis`)
            }
          >
            <Sparkles size={18} />
            AI Analysis
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              navigate(`/rooms/${roomId}/report`)
            }
          >
            <FileText size={18} />
            Generate Report
          </Button>

        </div>

      </div>

      {/* ====================================== */}
      {/* Room Information */}
      {/* ====================================== */}

      <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

        <h1 className="text-4xl font-bold text-white">
          {selectedRoom.roomName}
        </h1>

        <p className="mt-2 text-gray-400">
          {selectedRoom.roomType}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          <div>
            <p className="text-sm text-gray-400">
              Direction
            </p>

            <p className="mt-1 font-medium text-white">
              {selectedRoom.direction}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Status
            </p>

            <p className="mt-1 font-medium text-white">
              {selectedRoom.status}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Dimensions
            </p>

            <p className="mt-1 font-medium text-white">
              {selectedRoom.dimensions.length} ×{" "}
              {selectedRoom.dimensions.width} ×{" "}
              {selectedRoom.dimensions.height}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Windows / Doors
            </p>

            <p className="mt-1 font-medium text-white">
              {selectedRoom.windows} / {selectedRoom.doors}
            </p>
          </div>

        </div>

      </div>

      {/* ====================================== */}
      {/* Image Upload */}
      {/* ====================================== */}

      <section className="mt-10">

        <div className="mb-6 flex items-center gap-3">

          <Image className="text-indigo-400" />

          <h2 className="text-2xl font-semibold text-white">
            Room Images
          </h2>

        </div>

        <ImageUploader roomId={roomId} />

      </section>

      {/* ====================================== */}
      {/* Image Gallery */}
      {/* ====================================== */}

      <section className="mt-10">

        <ImageGallery roomId={roomId} />

      </section>

    </DashboardLayout>
  );
};

export default RoomDetailsPage;