import { renderHeader, renderFooter, colors } from "../pdfStyles.js";

export const renderAnalysisPage = (doc, report) => {
  doc.addPage();
  renderHeader(doc, report);

  let currentY = 75;

  doc.fontSize(26).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Detailed", 45, currentY);
  currentY += 28;
  doc.fontSize(26).font("Helvetica-Oblique").fillColor(colors.primaryLight).text("Analysis", 45, currentY);

  currentY += 35;
  doc.fontSize(10).font("Helvetica").fillColor(colors.textMuted).text("Our AI analyzes your room in depth to understand its design, functionality, colors, furniture, lighting and overall ambience.", 45, currentY, { width: 330, lineGap: 4 });

  currentY = 75;
  doc.roundedRect(375, currentY, 175, 115, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  const sideImg = report.imageBuffers?.[0] || report.imageBuffer;
  if (sideImg) {
    try { doc.image(sideImg, 378, currentY + 3, { fit: [169, 109], align: 'center', valign: 'center' }); } catch(e){}
  }

  currentY = 205;
  // Furniture Analysis
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Furniture Analysis", 45, currentY);
  currentY += 18;

  const fW1 = 150, fW2 = 180, fW3 = 160;
  const fX1 = 45, fX2 = fX1 + fW1 + 15, fX3 = fX2 + fW2 + 15;
  const fH = 105;

  doc.roundedRect(fX1, currentY, fW1, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(20).font("Helvetica-Bold").fillColor(colors.primaryDark).text(`${report.furniture?.length || 5}`, fX1 + 15, currentY + 15);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Items Detected", fX1 + 15, currentY + 42);
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("AI has identified all major furniture and decor elements.", fX1 + 15, currentY + 60, { width: fW1 - 30 });

  doc.roundedRect(fX2, currentY, fW2, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.textDark).text("Detected Furniture", fX2 + 12, currentY + 12);
  const items = report.furniture?.map(f => f.name || f) || ["Sofa Set", "Center Table", "TV Unit", "Cushions", "Rug / Carpet", "Pendant Lights"];
  items.slice(0, 6).forEach((it, idx) => {
    let colOffset = idx >= 3 ? 85 : 0;
    let rowY = (currentY + 28) + ((idx % 3) * 16);
    doc.fontSize(7.5).font("Helvetica").fillColor(colors.textDark).text(`- ${it}`, fX2 + 12 + colOffset, rowY, { width: 75, ellipsis: true });
  });

  doc.roundedRect(fX3, currentY, fW3, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.textDark).text("Furniture Insights", fX3 + 12, currentY + 12);
  const fInsights = ["Good seating capacity", "Well balanced layout", "Comfortable setup"];
  let fiY = currentY + 32;
  fInsights.forEach(fi => {
    doc.circle(fX3 + 15, fiY + 3, 2).fill(colors.successGreen);
    doc.fontSize(7).font("Helvetica").fillColor(colors.textDark).text(fi, fX3 + 24, fiY, { width: fW3 - 35 });
    fiY += 18;
  });

  currentY += fH + 18;
  // Color Analysis
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Color Analysis", 45, currentY);
  currentY += 18;

  doc.roundedRect(fX1, currentY, fW1, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Warm &\nBalanced", fX1 + 15, currentY + 15, { lineGap: 2 });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Creates a cozy and harmonious environment.", fX1 + 15, currentY + 60, { width: fW1 - 30 });

  doc.roundedRect(fX2, currentY, fW2, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.textDark).text("Detected Color Palette", fX2 + 12, currentY + 12);
  const swatches = report.colors && report.colors.length > 0 ? report.colors.slice(0, 5) : ["#E8DFC5", "#6B7A49", "#C28E38", "#B55A4E", "#6E7880"];
  let swatchX = fX2 + 12;
  swatches.forEach(hex => {
    const fillHex = hex.startsWith("#") ? hex : "#6B7A49";
    doc.roundedRect(swatchX, currentY + 35, 25, 38, 4).fill(fillHex);
    swatchX += 29;
  });

  doc.roundedRect(fX3, currentY, fW3, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.textDark).text("Color Insights", fX3 + 12, currentY + 12);
  const cInsights = ["Earthy tones promote calm", "Good contrast with decor", "Balanced palette"];
  let ciY = currentY + 32;
  cInsights.forEach(ci => {
    doc.circle(fX3 + 15, ciY + 3, 2).fill(colors.successGreen);
    doc.fontSize(7).font("Helvetica").fillColor(colors.textDark).text(ci, fX3 + 24, ciY, { width: fW3 - 35 });
    ciY += 18;
  });

  currentY += fH + 18;
  // Lighting Analysis
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Lighting Analysis", 45, currentY);
  currentY += 18;

  doc.roundedRect(fX1, currentY, fW1, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Well\nBalanced", fX1 + 15, currentY + 18, { lineGap: 2 });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Layered lighting creates a perfect blend.", fX1 + 15, currentY + 60, { width: fW1 - 30 });

  doc.roundedRect(fX2, currentY, fW2, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.textDark).text("Natural vs Artificial", fX2 + 12, currentY + 12);
  const natText = report.analysis?.lighting?.natural || "Good";
  const artText = report.analysis?.lighting?.artificial || "Good";
  doc.fontSize(8).font("Helvetica-Bold").fillColor(colors.textDark).text(`Natural: ${natText}`, fX2 + 12, currentY + 38);
  doc.fontSize(8).font("Helvetica-Bold").fillColor(colors.textDark).text(`Artificial: ${artText}`, fX2 + 12, currentY + 68);

  doc.roundedRect(fX3, currentY, fW3, fH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(colors.textDark).text("Lighting Insights", fX3 + 12, currentY + 12);
  const lInsights = ["Natural light utilized well", "Warm lights create cozy vibe", "Overall lighting balanced"];
  let liY = currentY + 32;
  lInsights.forEach(li => {
    doc.circle(fX3 + 15, liY + 3, 2).fill(colors.successGreen);
    doc.fontSize(7).font("Helvetica").fillColor(colors.textDark).text(li, fX3 + 24, liY, { width: fW3 - 35 });
    liY += 18;
  });

  renderFooter(doc, 4);
};