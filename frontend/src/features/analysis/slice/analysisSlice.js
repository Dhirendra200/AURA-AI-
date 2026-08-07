import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  analysis: null,

  loading: false,

  error: null,
};

const analysisSlice = createSlice({
  name: "analysis",

  initialState,

  reducers: {
    analysisStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    analysisSuccess: (
      state,
      action,
    ) => {
      state.loading = false;
      state.analysis =
        action.payload;
    },

    analysisFailure: (
      state,
      action,
    ) => {
      state.loading = false;
      state.error = action.payload;
    },

    clearAnalysis: (state) => {
      state.analysis = null;
      state.error = null;
    },
  },
});

export const {
  analysisStart,
  analysisSuccess,
  analysisFailure,
  clearAnalysis,
} = analysisSlice.actions;

export default analysisSlice.reducer;
