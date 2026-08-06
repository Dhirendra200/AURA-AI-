import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  rooms: [],
  selectedRoom: null,

  loading: false,
  error: null,
};

const roomSlice = createSlice({
  name: "room",

  initialState,

  reducers: {
    roomStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    roomFailure: (
      state,
      action,
    ) => {
      state.loading = false;
      state.error = action.payload;
    },

    setRooms: (
      state,
      action,
    ) => {
      state.loading = false;
      state.rooms = action.payload;
    },

    setSelectedRoom: (
      state,
      action,
    ) => {
      state.loading = false;
      state.selectedRoom =
        action.payload;
    },

    addRoom: (
      state,
      action,
    ) => {
      state.loading = false;

      state.rooms.unshift(
        action.payload,
      );
    },

    updateRoom: (
      state,
      action,
    ) => {
      state.loading = false;

      state.rooms =
        state.rooms.map((room) =>
          room._id ===
          action.payload._id
            ? action.payload
            : room,
        );

      if (
        state.selectedRoom?._id ===
        action.payload._id
      ) {
        state.selectedRoom =
          action.payload;
      }
    },

    deleteRoom: (
      state,
      action,
    ) => {
      state.loading = false;

      state.rooms =
        state.rooms.filter(
          (room) =>
            room._id !==
            action.payload,
        );

      if (
        state.selectedRoom?._id ===
        action.payload
      ) {
        state.selectedRoom = null;
      }
    },

    clearRoomState: (state) => {
      state.rooms = [];
      state.selectedRoom = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  roomStart,
  roomFailure,
  setRooms,
  setSelectedRoom,
  addRoom,
  updateRoom,
  deleteRoom,
  clearRoomState,
} = roomSlice.actions;

export default roomSlice.reducer;