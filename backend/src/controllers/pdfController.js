import SmartReport from "../models/SmartReport.js";

import { createPdf } from "../services/pdf/pdfGenerator.js";

import { getIO } from "../socket/socketServer.js";

export const generatePdfReport = async (req, res) => {
  try {
    // =====================================
    // Get Room ID
    // =====================================

    const { roomId } = req.params;

    // =====================================
    // Find Smart Report
    // =====================================

    const report = await SmartReport.findOne({
      room: roomId,
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found. Generate the report first.",
      });
    }

    console.log("📄 Generating PDF Report...");

    // =====================================
    // Generate PDF
    // =====================================

    await createPdf(report, res);

    console.log("✅ PDF Generated Successfully");

    // =====================================
    // Socket Event
    // =====================================

    const io = getIO();

    if (io) {
      io.emit("pdf-generated", {
        roomId,
        reportId: report._id,
        status: "completed",
        message: "PDF report generated successfully.",
      });
    }

  } catch (error) {

    console.error("PDF Generation Error");
    console.error(error);

    // =====================================
    // Socket Failure Event
    // =====================================

    const io = getIO();

    if (io) {
      io.emit("pdf-generation-failed", {
        roomId: req.params.roomId,
        status: "failed",
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};