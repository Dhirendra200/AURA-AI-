import { buildReport } from "../services/report/reportBuilder.js";
import { formatReport } from "../services/report/reportFormatter.js";
import { saveReport } from "../services/report/reportGenerator.js";
import { generateIdealRoomImage } from "../services/ai/idealImageService.js";
import { getIO } from "../socket/socketServer.js";

export const generateReport = async (req, res) => {
  try {
    const { roomId } = req.params;

    const report = await buildReport(roomId);

    const formattedReport = formatReport(report);

    // Generate AI Improvised Room Visual URL
    let improvedImageUrl = "";
    try {
      const imgResult = await generateIdealRoomImage(
        report.analysis?.idealRoomImagePrompt,
        {
          room: report.room,
          project: report.project,
          analysis: report.analysis,
          summary: report.summary,
        }
      );
      if (imgResult?.url) {
        improvedImageUrl = imgResult.url;
      }
    } catch (e) {
      console.error("AI Image Generation Error:", e.message);
    }

    const savedReport = await saveReport({
      ...report,
      ...formattedReport,
      improvedImageUrl: improvedImageUrl || report.analysis?.improvedImageUrl || "",
    });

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

    return res.status(200).json({
      success: true,
      message: "Smart report generated successfully.",
      report: savedReport,
    });

  } catch (error) {

    console.error("Report Generation Error", error);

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