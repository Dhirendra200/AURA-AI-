import api from "../../../api/axios";

// ============================================
// Upload Image
// ============================================

export const uploadRoomImage = async (
  roomId,
  file,
  onUploadProgress,
) => {
  const formData = new FormData();

  formData.append("image", file);

  const { data } = await api.post(
    `/images/upload/${roomId}`,
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },

      onUploadProgress,
    },
  );

  return data;
};