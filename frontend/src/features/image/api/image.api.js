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

// ============================================
// Get Room Images
// ============================================

export const getRoomImages = async (
  roomId,
) => {
  const { data } = await api.get(
    `/images/${roomId}`,
  );

  return data;
};

// ============================================
// Delete Room Image
// ============================================

export const deleteRoomImage = async (
  roomId,
  imageId,
) => {
  const { data } = await api.delete(
    `/images/${roomId}/${imageId}`,
  );

  return data;
};