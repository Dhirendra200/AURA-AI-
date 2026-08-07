import api from "../../../api/axios";

// ==========================================
// Generate Harmony Report
// ==========================================
export const generateHarmonyReport = async (roomId) => {
  const { data } = await api.post(`/harmony/${roomId}`);
  return data;
};