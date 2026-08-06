import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/slice/authSlice";
import projectReducer from "../features/project/slice/projectSlice";
import roomReducer from "../features/room/slice/roomSlice";
import imageReducer from "../features/image/slice/imageSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    project: projectReducer,
    room: roomReducer,
    image: imageReducer,
  },

  devTools: import.meta.env.DEV,
});