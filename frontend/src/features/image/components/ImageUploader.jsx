import { useRef } from "react";
import toast from "react-hot-toast";

import Button from "../../../components/ui/Button";

import useImages from "../hooks/useImages";

const ImageUploader = ({
  roomId,
}) => {
  const inputRef = useRef();

  const {
    uploading,
    uploadProgress,
    uploadImage,
  } = useImages();

  const handleSelect = () => {
    inputRef.current.click();
  };

  const handleUpload = async (
    event,
  ) => {
    const file =
      event.target.files[0];

    if (!file) return;

    try {
      await uploadImage(
        roomId,
        file,
      );

      toast.success(
        "Image uploaded successfully.",
      );
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message ||
          "Upload failed.",
      );
    }
  };

  return (
    <div className="rounded-3xl border border-dashed border-white/10 bg-[#111827] p-10 text-center">

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleUpload}
      />

      <h2 className="text-2xl font-semibold text-white">
        Upload Room Image
      </h2>

      <p className="mt-2 text-gray-400">
        JPG, PNG or WEBP (Max 5MB)
      </p>

      {uploading && (
        <div className="mt-8">

          <div className="h-3 overflow-hidden rounded-full bg-white/10">

            <div
              className="h-full bg-indigo-600 transition-all"
              style={{
                width: `${uploadProgress}%`,
              }}
            />

          </div>

          <p className="mt-3 text-sm text-gray-400">
            {uploadProgress}%
          </p>

        </div>
      )}

      <Button
        className="mt-8"
        onClick={handleSelect}
        loading={uploading}
      >
        Select Image
      </Button>

    </div>
  );
};

export default ImageUploader;