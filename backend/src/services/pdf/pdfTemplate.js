export const buildPdfTemplate = (report) => {
  return {
    title: "AURA Interior Intelligence Report",

    summary: report.summary || "No summary available.",

    roomType: report.analysis?.roomType || "N/A",

    projectStyle: report.project?.interiorStyle || "N/A",

    harmonyScore: report.overallScore || 0,

    furniture: report.furniture || [],

    colors: report.colors || [],

    lighting: report.lighting || [],

    vastu: report.vastu || [],

    generatedAt: new Date().toLocaleString()
  };
};  