import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  uploadStart,
  uploadProgress,
  uploadSuccess,
  uploadFailure,
} from "../slice/imageSlice";

import {
  uploadRoomImage,
} from "../api/image.api";

const getError = (error) =>
  error?.response?.data?.message ||
  error?.message ||
  "Upload failed.";

const useImages = () => {
  const dispatch = useDispatch();

  const imageState = useSelector(
    (state) => state.image,
  );

  const uploadImage = useCallback(
    async (roomId, file) => {
      try {
        dispatch(uploadStart());

        const response =
          await uploadRoomImage(
            roomId,
            file,
            (progressEvent) => {
              const percent = Math.round(
                (progressEvent.loaded * 100) /
                  progressEvent.total,
              );

              dispatch(
                uploadProgress(percent),
              );
            },
          );

        dispatch(
          uploadSuccess(response.image),
        );

        return response.image;
      } catch (error) {
        dispatch(
          uploadFailure(
            getError(error),
          ),
        );

        throw error;
      }
    },
    [dispatch],
  );

  return {
    ...imageState,
    uploadImage,
  };
};

export default useImages;