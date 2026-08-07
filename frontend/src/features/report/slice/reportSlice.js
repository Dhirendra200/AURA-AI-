import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  report: null,

  loading: false,

  error: null,
};

const reportSlice = createSlice({
  name: "report",

  initialState,

  reducers: {
    reportStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    reportSuccess: (
      state,
      action,
    ) => {
      state.loading = false;
      state.report = action.payload;
    },

    reportFailure: (
      state,
      action,
    ) => {
      state.loading = false;
      state.error = action.payload;
    },

    clearReport: (state) => {
      state.report = null;
      state.error = null;
    },
  },
});

export const {
  reportStart,
  reportSuccess,
  reportFailure,
  clearReport,
} = reportSlice.actions;

export default reportSlice.reducer;