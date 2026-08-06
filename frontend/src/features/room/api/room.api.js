import api from "../../../api/axios";

// ==========================================
// Create Room
// ==========================================

export const createRoom = async (roomData) => {
  const { data } = await api.post(
    "/rooms",
    roomData,
  );

  return data;
};

// ==========================================
// Get All Rooms of a Project
// ==========================================

export const getProjectRooms = async (
  projectId,
) => {
  const { data } = await api.get(
    `/rooms/project/${projectId}`,
  );

  return data;
};

// ==========================================
// Get Single Room
// ==========================================

export const getRoomById = async (
  roomId,
) => {
  const { data } = await api.get(
    `/rooms/${roomId}`,
  );

  return data;
};

// ==========================================
// Update Room
// ==========================================

export const updateRoom = async (
  roomId,
  roomData,
) => {
  const { data } = await api.put(
    `/rooms/${roomId}`,
    roomData,
  );

  return data;
};

// ==========================================
// Delete Room
// ==========================================

export const deleteRoom = async (
  roomId,
) => {
  const { data } = await api.delete(
    `/rooms/${roomId}`,
  );

  return data;
};