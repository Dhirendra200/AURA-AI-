import { useParams } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import RoomForm from "../../features/room/components/RoomForm";

const CreateRoomPage = () => {
  const { projectId } = useParams();

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-white">
            Create Room
          </h1>

          <p className="mt-2 text-gray-400">
            Add a new room to your project.
          </p>

        </div>

        <RoomForm
          projectId={projectId}
        />

      </div>
    </DashboardLayout>
  );
};

export default CreateRoomPage;