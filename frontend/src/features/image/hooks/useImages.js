import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchImagesStart,
  uploadStart,
  uploadProgress,
  uploadSuccess,
  uploadFailure,
  setImages,
  removeImage,
} from "../slice/imageSlice";

import {
  uploadRoomImage,
  getRoomImages,
  deleteRoomImage,
} from "../api/image.api";

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

const useImages = () => {
  const dispatch = useDispatch();
  const imageState = useSelector((state) => state.image);

  // ==========================================
  // Upload Image
  // ==========================================
  const uploadImage = useCallback(
    async (roomId, file) => {
      try {
        dispatch(uploadStart());

        const response = await uploadRoomImage(
          roomId,
          file,
          (progressEvent) => {
            if (!progressEvent.total) return;

            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total,
            );

            dispatch(uploadProgress(progress));
          },
        );

        dispatch(uploadSuccess(response.image));
        return response.image;
      } catch (error) {
        dispatch(uploadFailure(getErrorMessage(error, "Image upload failed.")));
        throw error;
      }
    },
    [dispatch],
  );

  // ==========================================
  // Fetch Images
  // ==========================================
  const fetchImages = useCallback(
    async (roomId) => {
      try {
        dispatch(fetchImagesStart()); // Uses fetch state, NOT upload state!

        const response = await getRoomImages(roomId);

        dispatch(setImages(response.images));
        return response.images;
      } catch (error) {
        dispatch(
          uploadFailure(getErrorMessage(error, "Unable to load images.")),
        );
        throw error;
      }
    },
    [dispatch],
  );

  // ==========================================
  // Delete Image
  // ==========================================
  const deleteImage = useCallback(
    async (roomId, imageId) => {
      try {
        dispatch(fetchImagesStart());

        await deleteRoomImage(roomId, imageId);

        dispatch(removeImage(imageId));
      } catch (error) {
        dispatch(
          uploadFailure(getErrorMessage(error, "Unable to delete image.")),
        );
        throw error;
      }
    },
    [dispatch],
  );

  return {
    ...imageState,
    uploadImage,
    fetchImages,
    deleteImage,
  };
};

export default useImages;
