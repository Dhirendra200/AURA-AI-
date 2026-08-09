import { renderHeader, renderFooter, colors } from "../pdfStyles.js";

export const renderActionPage = (doc, report) => {
  doc.addPage();
  renderHeader(doc, report);

  let currentY = 75;

  doc.fontSize(26).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Smart", 45, currentY);
  currentY += 28;
  doc.fontSize(26).font("Helvetica-Oblique").fillColor(colors.primaryLight).text("Recommendations", 45, currentY);

  currentY += 35;
  doc.fontSize(10).font("Helvetica").fillColor(colors.textMuted).text("Based on our detailed analysis, we've curated actionable recommendations to improve functionality, aesthetics and energy flow.", 45, currentY, { width: 320, lineGap: 4 });

  currentY = 75;
  doc.roundedRect(375, currentY, 175, 115, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  const sideImg = report.imageBuffers?.[0] || report.imageBuffer;
  if (sideImg) {
    try { doc.image(sideImg, 378, currentY + 3, { fit: [169, 109], align: 'center', valign: 'center' }); } catch(e){}
  }

  currentY = 210;
  // MUST DO
  doc.roundedRect(45, currentY, 505, 135, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("MUST DO", 60, currentY + 15);
  doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text("Essential changes for maximum impact", 130, currentY + 17);

  const mustDos = [
    { title: "Improve Lighting", desc: "Add layered lighting to eliminate shadows." },
    { title: "Enhance Seating Comfort", desc: "Add cushions for better relaxation." },
    { title: "Introduce Greenery", desc: "Add tall indoor plants to purify air." }
  ];
  let mdY = currentY + 40;
  mustDos.forEach((md, idx) => {
    doc.circle(70, mdY + 6, 9).fill(colors.primaryLight);
    doc.fontSize(8).font("Helvetica-Bold").fillColor("#FFFFFF").text(`0${idx+1}`, 62, mdY + 2);
    doc.fontSize(9).font("Helvetica-Bold").fillColor(colors.textDark).text(md.title, 95, mdY);
    doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text(md.desc, 220, mdY, { width: 260 });
    mdY += 28;
  });

  currentY += 150;
  // NICE TO HAVE
  doc.roundedRect(45, currentY, 505, 135, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.accentGold).text("NICE TO HAVE", 60, currentY + 15);
  doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text("Enhancements that add style and personality", 145, currentY + 17);

  const niceHaves = [
    { title: "Add Wall Art", desc: "Use artwork to fill empty wall spaces." },
    { title: "Accent Wall Panel", desc: "Add textured wall panel behind TV." },
    { title: "Area Rug Upgrade", desc: "A bigger rug can anchor furniture." }
  ];
  let nhY = currentY + 40;
  niceHaves.forEach((nh, idx) => {
    doc.circle(70, nhY + 6, 9).fill(colors.accentGold);
    doc.fontSize(8).font("Helvetica-Bold").fillColor("#FFFFFF").text(`0${idx+1}`, 62, nhY + 2);
    doc.fontSize(9).font("Helvetica-Bold").fillColor(colors.textDark).text(nh.title, 95, nhY);
    doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text(nh.desc, 220, nhY, { width: 260 });
    nhY += 28;
  });

  currentY += 150;
  // BUDGET TIPS
  doc.roundedRect(45, currentY, 505, 95, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.successGreen).text("BUDGET TIPS", 60, currentY + 15);
  doc.fontSize(8).font("Helvetica").fillColor(colors.textMuted).text("Smart ways to improve without overspending", 145, currentY + 17);

  const tips = [
    "Reuse existing furniture with new cushion covers or throws.",
    "Shop during sales or explore local markets for decor items.",
    "Use DIY wall art or prints instead of expensive frames."
  ];
  let tY = currentY + 38;
  tips.forEach(tip => {
    doc.circle(65, tY + 3, 2).fill(colors.successGreen);
    doc.fontSize(8).font("Helvetica").fillColor(colors.textDark).text(tip, 78, tY, { width: 420 });
    tY += 18;
  });

  renderFooter(doc, 5);
};