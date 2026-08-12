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
  return meta?.createdAt ? new Date(meta.createdAt).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Vector Star drawing helper for PDFKit
export const drawStar = (doc, cx, cy, spikes = 5, outerRadius = 5.5, innerRadius = 2.5, color = "#D4AF37") => {
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  let step = Math.PI / spikes;

  doc.save();
  doc.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    doc.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    doc.lineTo(x, y);
    rot += step;
  }
  doc.lineTo(cx, cy - outerRadius);
  doc.closePath();
  doc.fill(color);
  doc.restore();
};

// Render rating stars cleanly
export const drawRatingStars = (doc, startX, startY, rating = 4.5, totalStars = 5, color = colors.accentGold) => {
  const starGap = 15;
  for (let i = 0; i < totalStars; i++) {
    const cx = startX + i * starGap;
    const isFilled = i < Math.floor(rating);
    const isHalf = !isFilled && i < rating;
    const starColor = isFilled || isHalf ? color : "#C4C4C4";
    drawStar(doc, cx, startY, 5, 5.5, 2.5, starColor);
  }
};