import { renderHeader, renderFooter, colors } from "../pdfStyles.js";

export const renderSummaryPage = (doc, report) => {
  doc.addPage();
  renderHeader(doc, report);

  let currentY = 75;

  doc.fontSize(26).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Executive", 45, currentY);
  currentY += 28;
  doc.fontSize(26).font("Helvetica-Oblique").fillColor(colors.primaryLight).text("Summary", 45, currentY);

  currentY += 35;
  doc.fontSize(10).font("Helvetica").fillColor(colors.textMuted).text("A quick overview of your space analysis. Our AI has evaluated your room based on design, comfort, functionality and Vastu principles.", 45, currentY, { width: 320, lineGap: 4 });

  // Top right Thumbnail
  const topThumbX = 385, topThumbY = 70, topThumbW = 165, topThumbH = 125;
  doc.roundedRect(topThumbX, topThumbY, topThumbW, topThumbH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  
  const primaryImg = report.imageBuffers?.[0] || report.imageBuffer;
  if (primaryImg) {
    try { doc.image(primaryImg, topThumbX + 4, topThumbY + 4, { fit: [topThumbW - 8, topThumbH - 8], align: 'center', valign: 'center' }); } catch(e){}
  }

  currentY = 215;
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.accentGold).text("AT A GLANCE", 45, currentY, { align: "center", width: 505 });
  doc.strokeColor(colors.accentGold).lineWidth(0.5).moveTo(140, currentY + 5).lineTo(210, currentY + 5).stroke();
  doc.moveTo(335, currentY + 5).lineTo(405, currentY + 5).stroke();

  currentY += 20;
  const cardW = 118, cardH = 135, gap = 11;
  let startX = 45;

  // Card 1: Harmony Score
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Harmony Score", startX, currentY + 14, { align: "center", width: cardW });
  doc.fontSize(22).font("Helvetica-Bold").fillColor(colors.primaryDark).text(`${report.overallScore || 71}/100`, startX, currentY + 48, { align: "center", width: cardW });
  doc.fontSize(9).font("Helvetica-Bold").fillColor(colors.successGreen).text("Excellent", startX, currentY + 80, { align: "center", width: cardW });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Great balance and harmony.", startX, currentY + 100, { align: "center", width: cardW - 15 });

  // Card 2: Interior Style
  startX += cardW + gap;
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Interior Style", startX, currentY + 14, { align: "center", width: cardW });
  doc.fontSize(13).font("Helvetica-Bold").fillColor(colors.primaryDark).text(report.interiorStyle || "Modern Ethnic", startX, currentY + 52, { align: "center", width: cardW });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Blend of modern functionality & tradition.", startX, currentY + 85, { align: "center", width: cardW - 15 });

  // Card 3: Estimated Budget
  startX += cardW + gap;
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Estimated Budget", startX, currentY + 14, { align: "center", width: cardW });
  doc.fontSize(12).font("Helvetica-Bold").fillColor(colors.successGreen).text(report.budgetRange || "₹ 1,20,000 –\n₹ 1,50,000", startX, currentY + 48, { align: "center", width: cardW, lineGap: 2 });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Recommended range for enhancements.", startX, currentY + 95, { align: "center", width: cardW - 15 });

  // Card 4: Overall Rating
  startX += cardW + gap;
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Overall Rating", startX, currentY + 14, { align: "center", width: cardW });
  doc.fontSize(16).font("Helvetica-Bold").fillColor(colors.accentGold).text("★ ★ ★ ★ ✬", startX, currentY + 42, { align: "center", width: cardW });
  doc.fontSize(12).font("Helvetica-Bold").fillColor(colors.textDark).text("4.5 / 5", startX, currentY + 68, { align: "center", width: cardW });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Well designed space.", startX, currentY + 95, { align: "center", width: cardW - 15 });

  currentY += 155;
  doc.roundedRect(45, currentY, 505, 175, 10).fillAndStroke(colors.cardBackground, colors.cardBorder);

  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("AI Summary", 65, currentY + 20);
  doc.fontSize(8.5).font("Helvetica").fillColor(colors.textDark).text(report.summary || "Your study room reflects a balanced layout optimized for focus and productivity with good lighting and ergonomic setup.", 65, currentY + 42, { width: 260, lineGap: 4 });

  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Key Highlights", 355, currentY + 20);
  const highlights = ["Excellent space utilization", "Balanced color palette", "Good natural ventilation", "Positive Vastu alignment", "Warm and welcoming vibe"];
  let hY = currentY + 44;
  highlights.forEach(hl => {
    doc.circle(363, hY + 3, 2).fill(colors.primaryLight);
    doc.fontSize(8).font("Helvetica").fillColor(colors.textDark).text(hl, 375, hY, { width: 160 });
    hY += 21;
  });

  renderFooter(doc, 2);
};