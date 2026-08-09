import fs from "fs";

export const renderCoverPage = (doc, report) => {
  const pageWidth = doc.page.width;
  const pageHeight = doc.page.height;

  doc.rect(0, 0, pageWidth, pageHeight).fill("#FBF9F5");

  let leftX = 45;
  let currentY = 50;

  doc.fontSize(28).font("Helvetica-Bold").fillColor("#2C3E28").text("AURA", leftX, currentY);
  currentY += 28;
  doc.fontSize(9).font("Helvetica").fillColor("#7A8A7D").text("AI Interior & Vastu Planner", leftX, currentY, { characterSpacing: 1 });

  currentY += 45;
  doc.fontSize(42).font("Helvetica-Bold").fillColor("#1A2B20").text("Smart", leftX, currentY);
  currentY += 42;
  doc.fontSize(42).font("Helvetica-Oblique").fillColor("#3A5A40").text("Report", leftX, currentY);

  currentY += 50;
  doc.fontSize(8.5).font("Helvetica-Bold").fillColor("#555555").text("AI-POWERED INTERIOR INTELLIGENCE\nWITH ANCIENT VASTU WISDOM", leftX, currentY, { lineGap: 4 });

  currentY += 40;
  const metadataItems = [
    { label: "PROJECT NAME", value: report.projectName || "My Dream Home" },
    { label: "ROOM NAME", value: report.roomName || report.room || "Living Room" },
    { label: "GENERATED ON", value: report.createdAt ? new Date(report.createdAt).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : "06 May 2025" },
    { label: "GENERATED FOR", value: report.userName || "Riya Jha" },
  ];

  metadataItems.forEach((item) => {
    doc.fontSize(8).font("Helvetica-Bold").fillColor("#8C9E90").text(item.label, leftX, currentY);
    currentY += 11;
    doc.fontSize(11).font("Helvetica-Bold").fillColor("#2C3E28").text(item.value, leftX, currentY);
    currentY += 24;
  });

  // Right Side Image Frame
  const imgX = 315, imgY = 50, imgWidth = 235, imgHeight = 570;
  doc.roundedRect(imgX, imgY, imgWidth, imgHeight, 12).fillAndStroke("#F4F0E8", "#E3DCD1");

  // Render Image (Prefers buffer first, then local file path)
  let imageSource = report.imageBuffer || report.imagePath || report.imageUrl || report.image;
  let rendered = false;

  if (imageSource) {
    try {
      if (Buffer.isBuffer(imageSource)) {
        doc.image(imageSource, imgX + 10, imgY + 10, { fit: [imgWidth - 20, imgHeight - 20], align: "center", valign: "center" });
        rendered = true;
      } else if (typeof imageSource === "string" && fs.existsSync(imageSource)) {
        doc.image(imageSource, imgX + 10, imgY + 10, { fit: [imgWidth - 20, imgHeight - 20], align: "center", valign: "center" });
        rendered = true;
      }
    } catch (err) {
      console.error("Error rendering cover image:", err.message);
    }
  }

  if (!rendered) {
    renderPlaceholder(doc, imgX, imgY, imgWidth, imgHeight);
  }

  // Bottom 4-Pillar Banner
  const bannerY = 645, bannerWidth = 505, bannerHeight = 130, bannerX = 45;
  doc.roundedRect(bannerX, bannerY, bannerWidth, bannerHeight, 10).fillAndStroke("#F4F0E8", "#E6DFD5");

  const features = [
    { title: "AI ANALYSIS", desc: "Smart & Accurate\nPredictions" },
    { title: "VASTU GUIDANCE", desc: "Ancient Wisdom,\nModern Living" },
    { title: "PERSONALIZED", desc: "Tailored to Your Style,\nSpace & Budget" },
    { title: "ACTIONABLE", desc: "Practical Suggestions\nYou Can Use" },
  ];

  const colW = bannerWidth / 4;
  features.forEach((feat, index) => {
    let colX = bannerX + (index * colW) + 12;
    let colY = bannerY + 22;
    doc.fontSize(8.5).font("Helvetica-Bold").fillColor("#2C3E28").text(feat.title, colX, colY, { width: colW - 20 });
    colY += 22;
    doc.fontSize(7.5).font("Helvetica").fillColor("#666666").text(feat.desc, colX, colY, { width: colW - 20, lineGap: 3 });
  });

  doc.fontSize(8).font("Helvetica").fillColor("#888888").text(`© ${new Date().getFullYear()} AURA Interior Intelligence. All rights reserved.`, 45, 800, { align: "center", width: pageWidth - 90 });
};

function renderPlaceholder(doc, x, y, w, h) {
  doc.fontSize(11).font("Helvetica").fillColor("#777777").text("Room Visual Preview\nUnavailable", x + 20, y + (h / 2) - 20, { align: "center", width: w - 40 });
}