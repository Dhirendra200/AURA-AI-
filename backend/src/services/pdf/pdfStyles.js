export const colors = {
  primaryDark: "#2C3E28", // Deep architectural green
  primaryLight: "#3A5A40",
  backgroundCream: "#FBF9F5",
  cardBackground: "#F4F0E8",
  cardBorder: "#E3DCD1",
  textDark: "#1A2B20",
  textMuted: "#666666",
  textLight: "#8C9E90",
  accentGold: "#D4AF37",
  successGreen: "#2E7D32",
  warningOrange: "#ED6C02",
};

export const renderHeader = (doc, report) => {
  doc.save();
  // Brand top-left
  doc.fontSize(14).font("Helvetica-Bold").fillColor(colors.primaryDark).text("AURA", 45, 35, { continued: true });
  doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text("  |  AI Interior & Vastu Planner", { baseline: "middle" });

  // Project & Room top-right
  const projText = `Project: ${report.projectName || "My Dream Home"}   |   Room: ${report.roomName || report.room || "Living Room"}`;
  doc.fontSize(8).font("Helvetica-Bold").fillColor(colors.textDark).text(projText, 45, 38, { align: "right", width: 505 });

  // Thin separator rule
  doc.strokeColor(colors.cardBorder).lineWidth(0.75).moveTo(45, 55).lineTo(550, 55).stroke();
  doc.restore();
};

export const renderFooter = (doc, pageNumber) => {
  doc.save();
  doc.strokeColor(colors.cardBorder).lineWidth(0.75).moveTo(45, 805).lineTo(550, 805).stroke();

  doc.fontSize(8).font("Helvetica-Bold").fillColor(colors.primaryDark).text("AURA", 45, 815, { continued: true });
  doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text(" | Smart Report");

  doc.fontSize(8).font("Helvetica").text(pageNumber.toString(), 290, 815, { align: "center", width: 20 });

  const formattedDate = reportDateString(doc.options.reportMeta);
  doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text(`Generated on ${formattedDate}`, 45, 815, { align: "right", width: 505 });
  doc.restore();
};

function reportDateString(meta) {
  return meta?.createdAt ? new Date(meta.createdAt).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : "06 May 2025";
}