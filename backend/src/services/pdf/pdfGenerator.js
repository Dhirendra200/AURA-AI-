import PDFDocument from "pdfkit";
import { renderCoverPage } from "./templates/coverTemplate.js";
import { renderSummaryPage } from "./templates/summaryTemplate.js";
import { renderVisualsPage } from "./templates/visualsTemplate.js";
import { renderComparisonPage } from "./templates/comparisonTemplate.js";
import { renderAnalysisPage } from "./templates/analysisTemplate.js";
import { renderActionPage } from "./templates/actionTemplate.js";
import { renderVastuPage } from "./templates/vastuTemplate.js";

export const createPdf = async (report, res) => {
  // Initialize PDFDocument with A4 dimensions and metadata storage
  const doc = new PDFDocument({
    size: "A4",
    margin: 0,
    bufferPages: true,
    reportMeta: report
  });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=AURA_Smart_Report_${report.room || "Interior"}.pdf`
  );

  doc.pipe(res);

  try {
    // Page 1: Cover
    renderCoverPage(doc, report);

    // Page 2: Executive Summary
    renderSummaryPage(doc, report);

    // Page 3: Room Images & Visuals
    renderVisualsPage(doc, report);

    // Page 4: AI Improvised Room Transformation (Original vs. AI Improvised Visual)
    renderComparisonPage(doc, report);

    // Page 5: Detailed Analysis
    renderAnalysisPage(doc, report);

    // Page 6: Smart Recommendations
    renderActionPage(doc, report);

    // Page 7: Vastu Intelligence & Final Conclusion
    renderVastuPage(doc, report);

    doc.end();
  } catch (error) {
    console.error("Error generating modular PDF report:", error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: "Failed to generate PDF report." });
    }
  }
};