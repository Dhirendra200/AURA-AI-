import { useParams } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import RoomForm from "../../features/room/components/RoomForm";

const CreateRoomPage = () => {
  const { projectId } = useParams();

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm">

        <div className="mb-8">

          <h1 className="text-3xl font-serif text-gray-900">
            Create Room
          </h1>

          <p className="mt-2 text-sm text-gray-500">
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