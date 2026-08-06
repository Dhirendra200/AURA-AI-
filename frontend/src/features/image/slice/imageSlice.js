import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  images: [],

  uploading: false,

  uploadProgress: 0,

  error: null,
};

const imageSlice = createSlice({
  name: "image",

  initialState,

  reducers: {
    uploadStart: (state) => {
      state.uploading = true;
      state.uploadProgress = 0;
      state.error = null;
    },

    uploadProgress: (
      state,
      action,
    ) => {
      state.uploadProgress =
        action.payload;
    },

    uploadSuccess: (
      state,
      action,
    ) => {
      state.uploading = false;

      state.uploadProgress = 100;

      state.images.push(
        action.payload,
      );
    },

    uploadFailure: (
      state,
      action,
    ) => {
      state.uploading = false;

      state.error = action.payload;
    },

    setImages: (
      state,
      action,
    ) => {
      state.images = action.payload;
    },
  },
});

export const {
  uploadStart,
  uploadProgress,
  uploadSuccess,
  uploadFailure,
  setImages,
} = imageSlice.actions;

export default imageSlice.reducer;