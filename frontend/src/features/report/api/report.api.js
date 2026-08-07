import api from "../../../api/axios";

// ==========================================
// Generate Smart Report
// ==========================================

export const generateReport = async (
  roomId,
) => {
  const { data } = await api.post(
    `/report/${roomId}`,
  );

  return data;
};