import { renderHeader, renderFooter, colors } from "../pdfStyles.js";

export const renderVisualsPage = (doc, report) => {
  doc.addPage();
  renderHeader(doc, report);

  let currentY = 75;

  doc.fontSize(26).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Room Images", 45, currentY);
  currentY += 28;
  doc.fontSize(26).font("Helvetica-Oblique").fillColor(colors.primaryLight).text("& Visual Overview", 45, currentY);

  currentY += 35;
  doc.fontSize(10).font("Helvetica").fillColor(colors.textMuted).text("These are the original images of your room used for AI analysis. Our system examines key elements, layout, colors, and textures to generate accurate insights.", 45, currentY, { width: 310, lineGap: 4 });

  doc.roundedRect(375, 75, 175, 115, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Image Quality Tips", 390, 88);
  const tips = ["Clear and well-lit images", "Capture all key angles.", "Avoid clutter for accuracy"];
  let tY = 108;
  tips.forEach(t => {
    doc.circle(397, tY + 3, 1.5).fill(colors.primaryLight);
    doc.fontSize(7.5).font("Helvetica").fillColor(colors.textDark).text(t, 406, tY, { width: 135 });
    tY += 18;
  });

  currentY = 215;
  doc.fontSize(9).font("Helvetica-Bold").fillColor(colors.accentGold).text("ORIGINAL IMAGES", 45, currentY);
  doc.strokeColor(colors.accentGold).lineWidth(0.5).moveTo(145, currentY + 4).lineTo(550, currentY + 4).stroke();

  currentY += 15;
  const mainImgW = 505, mainImgH = 205;
  doc.roundedRect(45, currentY, mainImgW, mainImgH, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  
  // Render main hero image (Buffer 0)
  const heroImg = report.imageBuffers?.[0] || report.imageBuffer;
  if (heroImg) {
    try { doc.image(heroImg, 48, currentY + 3, { fit: [mainImgW - 6, mainImgH - 6], align: 'center', valign: 'center' }); } catch(e){}
  }

  currentY += 215;
  // Render sub-thumbnails (Buffers 0, 1, 2)
  const subW = 161, subH = 95, subGap = 11;
  let subX = 45;
  for (let i = 0; i < 3; i++) {
    doc.roundedRect(subX, currentY, subW, subH, 6).fillAndStroke(colors.cardBackground, colors.cardBorder);
    const subImg = report.imageBuffers?.[i] || report.imageBuffer;
    if (subImg) {
      try { doc.image(subImg, subX + 3, currentY + 3, { fit: [subW - 6, subH - 6], align: 'center', valign: 'center' }); } catch(e){}
    }
    subX += subW + subGap;
  }

  currentY += 108;
  doc.roundedRect(45, currentY, 505, 75, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.primaryDark).text("What We Analyze", 60, currentY + 15);
  doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text("Our AI analyzes layouts, furniture placement, lighting, colors, textures, and Vastu alignment to provide a complete interior intelligence report.", 60, currentY + 32, { width: 230, lineGap: 3 });

  const analysisPoints = ["Layout & Space Utilization", "Furniture & Decor Elements", "Colors & Textures", "Lighting & Ambiance", "Vastu Alignment"];
  let pX = 310, pY = currentY + 12;
  analysisPoints.forEach(pt => {
    doc.fontSize(7.5).font("Helvetica-Bold").fillColor(colors.successGreen).text("✓", pX, pY);
    doc.fontSize(7.5).font("Helvetica").fillColor(colors.textDark).text(pt, pX + 14, pY);
    pY += 12;
  });

  renderFooter(doc, 3);
};