import { renderHeader, renderFooter, colors } from "../pdfStyles.js";

export const renderVastuPage = (doc, report) => {
  doc.addPage();
  renderHeader(doc, report);

  let currentY = 75;

  doc.fontSize(26).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Vastu Intelligence", 45, currentY);
  currentY += 28;
  doc.fontSize(26).font("Helvetica-Oblique").fillColor(colors.primaryLight).text("& Final Conclusion", 45, currentY);

  currentY += 35;
  doc.fontSize(10).font("Helvetica").fillColor(colors.textMuted).text("Our Vastu analysis evaluates your space based on the five elements and directional energy flow to promote harmony, health and positive energy.", 45, currentY, { width: 310, lineGap: 4 });

  currentY = 75;
  doc.roundedRect(375, currentY, 175, 115, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  const sideImg = report.imageBuffers?.[0] || report.imageBuffer;
  if (sideImg) {
    try { doc.image(sideImg, 378, currentY + 3, { fit: [169, 109], align: 'center', valign: 'center' }); } catch(e){}
  }

  currentY = 210;
  // Vastu Compass Box
  doc.roundedRect(45, currentY, 240, 160, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.primaryDark).text("VASTU DIRECTIONAL GRID", 60, currentY + 15);
  doc.circle(165, currentY + 95, 45).stroke(colors.primaryLight);
  doc.fontSize(8).font("Helvetica-Bold").fillColor(colors.textDark).text("N", 160, currentY + 45);
  doc.text("S", 160, currentY + 135);
  doc.text("E", 200, currentY + 90);
  doc.text("W", 120, currentY + 90);

  // Dynamic Vastu Table Box
  doc.roundedRect(295, currentY, 255, 160, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.textDark).text("Aspect", 310, currentY + 12);
  doc.text("Status", 430, currentY + 12);
  doc.text("Insight", 480, currentY + 12);

  // Pulls dynamically from database report.vastu, falling back if empty
  const vastuRows = report.vastu && report.vastu.length > 0 ? report.vastu : [
    { aspect: "Entrance (North)", status: "✓", insight: "Excellent energy flow." },
    { aspect: "Seating (West)", status: "✓", insight: "Good for stability." },
    { aspect: "TV / Electronics", status: "!", insight: "Consider relocating." },
    { aspect: "Plants (North-East)", status: "✓", insight: "Purifies energy." }
  ];

  let vY = currentY + 32;
  vastuRows.slice(0, 4).forEach(vr => {
    doc.fontSize(8).font("Helvetica-Bold").fillColor(colors.textDark).text(vr.aspect || vr.name || "Zone Item", 310, vY, { width: 110, ellipsis: true });
    doc.fontSize(8).font("Helvetica-Bold").fillColor((vr.status === "✓" || vr.status === "positive") ? colors.successGreen : colors.warningOrange).text(vr.status || "✓", 435, vY);
    doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text(vr.insight || vr.traditionalInsight || vr.note || "Balanced flow", 470, vY, { width: 75, ellipsis: true });
    vY += 28;
  });

  currentY += 175;
  // Final Conclusion Box
  doc.roundedRect(45, currentY, 505, 125, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Final Conclusion", 65, currentY + 15);
  doc.fontSize(8.5).font("Helvetica").fillColor(colors.textDark).text(report.conclusion || "Your study room has great potential with a strong foundation in layout, comfort and energy balance. With a few thoughtful improvements, your space can become even more optimized for focus.", 65, currentY + 38, { width: 240, lineGap: 4 });

  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Key Strengths", 335, currentY + 15);
  const strengths = ["Balanced layout and space utilization", "Good natural light and ventilation", "Comfortable furniture arrangement", "Positive Vastu alignment"];
  let sY = currentY + 38;
  strengths.forEach(st => {
    doc.fontSize(7.5).font("Helvetica-Bold").fillColor(colors.successGreen).text("✓", 335, sY);
    doc.fontSize(7.5).font("Helvetica").fillColor(colors.textDark).text(st, 350, sY, { width: 185 });
    sY += 18;
  });

  renderFooter(doc, 6);
};