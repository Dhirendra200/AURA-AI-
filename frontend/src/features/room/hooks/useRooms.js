import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  roomStart,
  roomFailure,
  setRooms,
  setSelectedRoom,
  addRoom,
  updateRoom,
  deleteRoom,
} from "../slice/roomSlice";

import {
  createRoom,
  getProjectRooms,
  getRoomById,
  updateRoom as updateRoomApi,
  deleteRoom as deleteRoomApi,
} from "../api/room.api";

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.message ||
  fallback;

const useRooms = () => {
  const dispatch = useDispatch();

  const roomState = useSelector(
    (state) => state.room,
  );

  // ===============================
  // Fetch Rooms
  // ===============================

  const fetchRooms = useCallback(
    async (projectId) => {
      try {
        dispatch(roomStart());

        const response =
          await getProjectRooms(projectId);

        dispatch(
          setRooms(response.rooms),
        );
      } catch (error) {
        dispatch(
          roomFailure(
            getErrorMessage(
              error,
              "Failed to load rooms.",
            ),
          ),
        );
      }
    },
    [dispatch],
  );

  // ===============================
  // Fetch Room
  // ===============================

  const fetchRoom = useCallback(
    async (roomId) => {
      try {
        dispatch(roomStart());

        const response =
          await getRoomById(roomId);

        dispatch(
          setSelectedRoom(
            response.room,
          ),
        );
      } catch (error) {
        dispatch(
          roomFailure(
            getErrorMessage(
              error,
              "Failed to load room.",
            ),
          ),
        );
      }
    },
    [dispatch],
  );

  // ===============================
  // Create
  // ===============================

  const createNewRoom =
    useCallback(
      async (roomData) => {
        try {
          dispatch(roomStart());

          const response =
            await createRoom(roomData);

          dispatch(
            addRoom(response.room),
          );

          return response.room;
        } catch (error) {
          dispatch(
            roomFailure(
              getErrorMessage(
                error,
                "Failed to create room.",
              ),
            ),
          );

          throw error;
        }
      },
      [dispatch],
    );

  // ===============================
  // Update
  // ===============================

  const editRoom =
    useCallback(
      async (
        roomId,
        roomData,
      ) => {
        try {
          dispatch(roomStart());

          const response =
            await updateRoomApi(
              roomId,
              roomData,
            );

          dispatch(
            updateRoom(
              response.room,
            ),
          );

          return response.room;
        } catch (error) {
          dispatch(
            roomFailure(
              getErrorMessage(
                error,
                "Failed to update room.",
              ),
            ),
          );

          throw error;
        }
      },
      [dispatch],
    );

  // ===============================
  // Delete
  // ===============================

  const removeRoom =
    useCallback(
      async (roomId) => {
        try {
          dispatch(roomStart());

          await deleteRoomApi(
            roomId,
          );

          dispatch(
            deleteRoom(roomId),
          );
        } catch (error) {
          dispatch(
            roomFailure(
              getErrorMessage(
                error,
                "Failed to delete room.",
              ),
            ),
          );

          throw error;
        }
      },
      [dispatch],
    );

  return {
    ...roomState,

    fetchRooms,
    fetchRoom,

    createNewRoom,
    editRoom,
    removeRoom,
  };
};

export default useRooms;