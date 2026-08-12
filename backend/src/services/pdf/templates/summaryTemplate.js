import { renderHeader, renderFooter, colors, drawRatingStars } from "../pdfStyles.js";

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

  const score = report.overallScore || report.harmonyScore || 71;
  const scoreLabel = score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Needs Work";

  // Card 1: Harmony Score
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Harmony Score", startX, currentY + 15, { align: "center", width: cardW });
  doc.fontSize(22).font("Helvetica-Bold").fillColor(colors.primaryDark).text(`${score}/100`, startX, currentY + 44, { align: "center", width: cardW });
  doc.fontSize(9).font("Helvetica-Bold").fillColor(colors.successGreen).text(scoreLabel, startX, currentY + 74, { align: "center", width: cardW });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Great balance and harmony.", startX, currentY + 98, { align: "center", width: cardW - 15 });

  // Card 2: Interior Style
  startX += cardW + gap;
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Interior Style", startX, currentY + 15, { align: "center", width: cardW });
  doc.fontSize(12).font("Helvetica-Bold").fillColor(colors.primaryDark).text(report.interiorStyle || report.project?.interiorStyle || "Modern Ethnic", startX, currentY + 44, { align: "center", width: cardW - 10 });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Blend of modern functionality & tradition.", startX, currentY + 98, { align: "center", width: cardW - 15 });

  // Card 3: Estimated Budget
  startX += cardW + gap;
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Estimated Budget", startX, currentY + 15, { align: "center", width: cardW });
  
  // Format budget cleanly using ASCII characters to prevent PDFKit font encoding corruption
  let budgetText = "Rs. 1,20,000 -\n1,50,000";
  if (report.budgetRange) {
    budgetText = report.budgetRange.replace(/₹/g, "Rs. ");
  } else if (report.project?.budget || report.budget) {
    const bVal = Number(report.project?.budget || report.budget);
    if (bVal > 0) {
      budgetText = `Rs. ${bVal.toLocaleString('en-IN')}`;
    }
  }
  
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.successGreen).text(budgetText, startX + 5, currentY + 44, { align: "center", width: cardW - 10, lineGap: 2 });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Recommended range for enhancements.", startX, currentY + 98, { align: "center", width: cardW - 15 });

  // Card 4: Overall Rating
  startX += cardW + gap;
  doc.roundedRect(startX, currentY, cardW, cardH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.textDark).text("Overall Rating", startX, currentY + 15, { align: "center", width: cardW });
  
  // Render golden vector stars cleanly (5 stars, 4.5 filled)
  drawRatingStars(doc, startX + 29, currentY + 44, 4.5);
  
  doc.fontSize(12).font("Helvetica-Bold").fillColor(colors.textDark).text("4.5 / 5", startX, currentY + 68, { align: "center", width: cardW });
  doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text("Well designed space.", startX, currentY + 98, { align: "center", width: cardW - 15 });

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