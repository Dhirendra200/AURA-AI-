import { buildReport } from "../services/report/reportBuilder.js";
import { formatReport } from "../services/report/reportFormatter.js";
import { saveReport } from "../services/report/reportGenerator.js";
import { getIO } from "../socket/socketServer.js";

export const generateReport = async (req, res) => {
  try {
    // =====================================
    // Get Room ID
    // =====================================

    const { roomId } = req.params;

    // =====================================
    // Build Report
    // =====================================

    const report = await buildReport(roomId);

    // =====================================
    // Format Report
    // =====================================

    const formattedReport = formatReport(report);

    // =====================================
    // Save Report
    // =====================================

    const savedReport = await saveReport({
      ...report,
      ...formattedReport,
    });

    // =====================================
    // Socket Event
    // =====================================

    const io = getIO();

    if (io) {
      io.emit("report-generated", {
        roomId,
        reportId: savedReport._id,
        status: "completed",
        message: "Smart report generated successfully.",
      });
    }

    console.log("📄 Smart Report Generated");

    // =====================================
    // Response
    // =====================================

    return res.status(200).json({
      success: true,
      message: "Smart report generated successfully.",
      report: savedReport,
    });

  } catch (error) {

    console.error("Report Generation Error");
    console.error(error);

    // =====================================
    // Socket Failure Event
    // =====================================

    const io = getIO();

    if (io) {
      io.emit("report-generation-failed", {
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