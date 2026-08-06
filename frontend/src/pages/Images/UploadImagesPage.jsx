import { useParams } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import ImageUploader from "../../features/image/components/ImageUploader";

const UploadImagesPage = () => {
  const { roomId } = useParams();

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-5xl">

        <h1 className="mb-8 text-4xl font-bold text-white">
          Upload Images
        </h1>

        <ImageUploader
          roomId={roomId}
        />

      </div>

    </DashboardLayout>
  );
};

export default UploadImagesPage;