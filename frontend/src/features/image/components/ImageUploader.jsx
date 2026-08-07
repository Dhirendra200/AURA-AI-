import { useRef } from "react";
import toast from "react-hot-toast";
import { UploadCloud } from "lucide-react";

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
    <div className="rounded-3xl border border-dashed border-[#556B42]/40 bg-white p-10 text-center shadow-sm transition hover:border-[#556B42]">

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleUpload}
      />

      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#556B42]/10 text-[#556B42]">
        <UploadCloud size={40} />
      </div>

      <h2 className="text-xl font-serif text-gray-900">
        Drag & drop your image here
      </h2>

      <p className="mt-1 text-sm text-gray-400">
        or
      </p>

      <button
        type="button"
        onClick={handleSelect}
        disabled={uploading}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] disabled:opacity-50"
      >
        <UploadCloud size={18} />
        {uploading ? "Uploading..." : "Browse Files"}
      </button>

      <p className="mt-4 text-xs text-gray-400">
        Supports JPG, PNG, WebP (Max 10MB)
      </p>

      {uploading && (
        <div className="mt-8">
          <div className="h-3 overflow-hidden rounded-full bg-gray-100 border border-[#EBE4D8]">
            <div
              className="h-full bg-[#556B42] transition-all"
              style={{
                width: `${uploadProgress}%`,
              }}
            />
          </div>
          <p className="mt-2 text-sm text-gray-500 font-medium">
            Uploading... {uploadProgress}%
          </p>
        </div>
      )}

    </div>
  );
};

export default ImageUploader;