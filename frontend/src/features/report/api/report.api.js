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

// ==========================================
// Download Report PDF from Backend Directory
// ==========================================
export const downloadReportPDF = async (roomId) => {
  const response = await api.get(`/report/pdf/${roomId}`, {
    responseType: "blob", // Important for handling binary PDF data
  });
  
  // Create a local blob link and trigger auto-download
  const blob = new Blob([response.data], { type: "application/pdf" });
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = `AURA-Report-${roomId.slice(-6).toUpperCase()}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};