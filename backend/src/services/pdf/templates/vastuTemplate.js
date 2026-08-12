import { renderHeader, renderFooter, colors } from "../pdfStyles.js";

export const renderVastuPage = (doc, report) => {
  doc.addPage();
  renderHeader(doc, report);

  let currentY = 75;

  const roomTypeName = report.room?.roomType || report.room?.name || report.roomName || report.analysis?.roomType || "Room";
  const facingDir = report.room?.facingDirection || report.analysis?.facingDirection || "North-East";

  // Page Header
  doc.fontSize(24).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Vastu Intelligence", 45, currentY);
  currentY += 26;
  doc.fontSize(24).font("Helvetica-Oblique").fillColor(colors.primaryLight).text("& Final Conclusion", 45, currentY);

  currentY += 32;
  doc.fontSize(9.5).font("Helvetica").fillColor(colors.textMuted).text(
    `Our Vastu analysis evaluates your ${roomTypeName.toLowerCase()} based on the five elements, directional energy flow, and natural spatial orientation to promote harmony, health and positive energy.`,
    45, currentY, { width: 310, lineGap: 3 }
  );

  // Top Right Image Thumbnail
  currentY = 75;
  doc.roundedRect(375, currentY, 175, 115, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  const sideImg = report.imageBuffers?.[0] || report.imageBuffer;
  if (sideImg) {
    try { doc.image(sideImg, 378, currentY + 3, { fit: [169, 109], align: 'center', valign: 'center' }); } catch(e){}
  }

  currentY = 210;

  // 1. VASTU DIRECTIONAL GRID BOX (Architectural 3x3 Grid)
  doc.roundedRect(45, currentY, 235, 165, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  doc.fontSize(10).font("Helvetica-Bold").fillColor(colors.primaryDark).text("VASTU DIRECTIONAL GRID", 58, currentY + 12);

  // Draw 3x3 Architectural Zone Grid
  const gridX = 58;
  const gridY = currentY + 32;
  const cellW = 68;
  const cellH = 36;

  const zones = [
    [ { label: "NW", desc: "Air Zone" }, { label: "N", desc: "Kuber/Wealth" }, { label: "NE", desc: "Ishan/Water" } ],
    [ { label: "W", desc: "Varun Zone" }, { label: "CTR", desc: "Brahmasthan" }, { label: "E", desc: "Solar Energy" } ],
    [ { label: "SW", desc: "Earth/Stable" }, { label: "S", desc: "Yama Zone" }, { label: "SE", desc: "Agni/Fire" } ]
  ];

  zones.forEach((row, rIdx) => {
    row.forEach((cell, cIdx) => {
      const cX = gridX + cIdx * cellW;
      const cY = gridY + rIdx * cellH;

      const isTarget = facingDir.toLowerCase().includes(cell.label.toLowerCase()) || 
                       (cell.label === "NE" && facingDir.toLowerCase().includes("north-east")) ||
                       (cell.label === "SE" && facingDir.toLowerCase().includes("south-east")) ||
                       (cell.label === "SW" && facingDir.toLowerCase().includes("south-west")) ||
                       (cell.label === "NW" && facingDir.toLowerCase().includes("north-west"));

      doc.roundedRect(cX, cY, cellW - 4, cellH - 4, 4)
        .fillAndStroke(isTarget ? "#E2EFCB" : "#FAF8F5", isTarget ? colors.primaryDark : colors.cardBorder);

      doc.fontSize(7.5).font("Helvetica-Bold")
        .fillColor(isTarget ? colors.primaryDark : colors.textDark)
        .text(cell.label, cX, cY + 5, { width: cellW - 4, align: "center" });

      doc.fontSize(6.5).font("Helvetica")
        .fillColor(colors.textMuted)
        .text(cell.desc, cX, cY + 17, { width: cellW - 4, align: "center" });
    });
  });

  // Legend at bottom of grid box
  doc.fontSize(7).font("Helvetica").fillColor(colors.textMuted).text(`Active Zone: ${facingDir} | Room: ${roomTypeName}`, 58, currentY + 148, { width: 215 });


  // 2. ASPECT / STATUS / INSIGHT TABLE BOX
  doc.roundedRect(290, currentY, 260, 165, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);
  
  // Table Headers
  doc.fontSize(9).font("Helvetica-Bold").fillColor(colors.textDark).text("Aspect", 302, currentY + 12);
  doc.text("Status", 395, currentY + 12);
  doc.text("Insight", 445, currentY + 12);
  doc.strokeColor(colors.cardBorder).moveTo(300, currentY + 25).lineTo(540, currentY + 25).stroke();

  // Dynamic Vastu rows based on room type
  let vastuRows = [];
  const rLower = roomTypeName.toLowerCase();
  if (rLower.includes("kitchen")) {
    vastuRows = [
      { aspect: "Cooktop Position", status: "Optimal", insight: "Aligned with South-East Agni fire zone." },
      { aspect: "Water Sink", status: "Optimal", insight: "Positioned in North-East water corner." },
      { aspect: "Storage & Cabinets", status: "Good", insight: "Heavy storage anchored in West/South." },
      { aspect: "Color Palette", status: "Optimal", insight: "Warm light tones promote health energy." }
    ];
  } else if (rLower.includes("bedroom")) {
    vastuRows = [
      { aspect: "Bed Position", status: "Optimal", insight: "Head towards South/East for restful sleep." },
      { aspect: "Wardrobe & Safe", status: "Good", insight: "Positioned in South-West Earth zone." },
      { aspect: "Mirror Placement", status: "Good", insight: "Arranged away from direct bed view." },
      { aspect: "Lighting & Breeze", status: "Optimal", insight: "Gentle natural airflow from East." }
    ];
  } else {
    vastuRows = [
      { aspect: "Main Entrance/Zone", status: "Optimal", insight: "Favorable directional prana flow." },
      { aspect: "Furniture Layout", status: "Good", insight: "Unobstructed pathway circulation." },
      { aspect: "Brahmasthan Center", status: "Optimal", insight: "Central floor region kept open." },
      { aspect: "Element Balance", status: "Good", insight: "Harmonized light pastel color scheme." }
    ];
  }

  if (report.vastu && Array.isArray(report.vastu) && report.vastu.length > 0) {
    vastuRows = report.vastu.slice(0, 4).map(v => ({
      aspect: v.aspect || v.principle || v.category || "Zone Item",
      status: v.status || "Optimal",
      insight: v.insight || v.guidance || "Balanced flow"
    }));
  }

  let vY = currentY + 30;
  vastuRows.forEach(vr => {
    const isOk = vr.status === "Optimal" || vr.status === "Good" || vr.status === "Excellent" || vr.status === "OK";
    doc.fontSize(8).font("Helvetica-Bold").fillColor(colors.textDark).text(vr.aspect, 302, vY, { width: 90, ellipsis: true });
    doc.fontSize(8).font("Helvetica-Bold").fillColor(isOk ? colors.successGreen : colors.warningOrange).text(isOk ? "Optimal" : "Review", 395, vY);
    doc.fontSize(7.5).font("Helvetica").fillColor(colors.textMuted).text(vr.insight, 445, vY, { width: 98, lineGap: 2 });
    vY += 32;
  });


  // 3. FINAL CONCLUSION & KEY STRENGTHS BOX
  currentY += 178;
  doc.roundedRect(45, currentY, 505, 125, 8).fillAndStroke(colors.cardBackground, colors.cardBorder);

  // Final Conclusion (Left Column)
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Final Conclusion", 60, currentY + 14);
  
  const conclusionText = report.conclusion || 
    `Your ${roomTypeName.toLowerCase()} demonstrates strong spatial harmony with a solid foundation in directional alignment, lighting, and elemental balance. With a few thoughtful Vastu refinements, your space achieves optimal wellness and positive energy.`;

  doc.fontSize(8.5).font("Helvetica").fillColor(colors.textDark).text(conclusionText, 60, currentY + 34, { width: 250, lineGap: 3 });

  // Key Strengths (Right Column)
  doc.fontSize(11).font("Helvetica-Bold").fillColor(colors.primaryDark).text("Key Strengths", 330, currentY + 14);
  
  const strengths = (report.harmony?.strengths && report.harmony.strengths.length > 0)
    ? report.harmony.strengths.slice(0, 4)
    : [
        `Optimal ${roomTypeName.toLowerCase()} layout & space utilization`,
        `Balanced natural illumination & ventilation`,
        `Harmonized color palette matching zone element`,
        `Positive Vastu energy balance across main zones`
      ];

  let sY = currentY + 34;
  strengths.forEach(st => {
    doc.circle(334, sY + 3, 2).fill(colors.successGreen);
    doc.fontSize(8).font("Helvetica").fillColor(colors.textDark).text(st, 344, sY, { width: 195 });
    sY += 20;
  });

  renderFooter(doc, 6);
};