import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  images: [],
  uploading: false,
  loading: false,
  uploadProgress: 0,
  error: null,
};

const imageSlice = createSlice({
  name: "image",
  initialState,
  reducers: {
    // Fetch / General Loading Start
    fetchImagesStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    // Upload Start (Strictly for file uploads)
    uploadStart: (state) => {
      state.uploading = true;
      state.uploadProgress = 0;
      state.error = null;
    },

    uploadProgress: (state, action) => {
      state.uploadProgress = action.payload;
    },

    uploadSuccess: (state, action) => {
      state.uploading = false;
      state.uploadProgress = 100;
      state.images.push(action.payload);
    },

    uploadFailure: (state, action) => {
      state.uploading = false;
      state.uploadProgress = 0;
      state.error = action.payload;
    },

    setImages: (state, action) => {
      state.images = action.payload;
      state.loading = false;
      state.error = null;
    },

    addImage: (state, action) => {
      state.images.push(action.payload);
    },

    removeImage: (state, action) => {
      state.images = state.images.filter(
        (image) => image._id !== action.payload,
      );
    },

    clearImageError: (state) => {
      state.error = null;
    },

    resetImages: (state) => {
      state.images = [];
      state.uploading = false;
      state.loading = false;
      state.uploadProgress = 0;
      state.error = null;
    },
  },
});

export const {
  fetchImagesStart,
  uploadStart,
  uploadProgress,
  uploadSuccess,
  uploadFailure,
  setImages,
  addImage,
  removeImage,
  clearImageError,
  resetImages,
} = imageSlice.actions;

export default imageSlice.reducer;