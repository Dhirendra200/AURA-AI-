import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  harmony: null,
  loading: false,
  error: null,
};

const harmonySlice = createSlice({
  name: "harmony",
  initialState,
  reducers: {
    harmonyStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    harmonySuccess: (state, action) => {
      state.loading = false;
      state.harmony = action.payload;
    },
    harmonyFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearHarmony: (state) => {
      state.harmony = null;
      state.error = null;
    },
  },
});

export const {
  harmonyStart,
  harmonySuccess,
  harmonyFailure,
  clearHarmony,
} = harmonySlice.actions;

export default harmonySlice.reducer;