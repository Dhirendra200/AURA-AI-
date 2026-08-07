import api from "../../../api/axios";

// ==========================================
// Analyze Room
// ==========================================

export const analyzeRoom = async (
  roomId,
) => {
  const { data } = await api.post(
    `/analysis/${roomId}`,
  );

  return data;
};