import SmartReport from "../models/SmartReport.js";
import { createPdf } from "../services/pdf/pdfGenerator.js";
import { generateIdealRoomImage } from "../services/ai/idealImageService.js";
import { getIO } from "../socket/socketServer.js";

export const downloadReportPDF = async (req, res) => {
  try {
    const { roomId } = req.params;

    const report = await SmartReport.findOne({ room: roomId })
      .populate("room")
      .populate("project");

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found. Generate the report first.",
      });
    }

    // Extract raw image items (handling both object arrays with .url and string arrays)
    const rawImagesSource = report.room?.images || report.room?.imageUrls || 
                            [report.room?.imageUrl || report.room?.image || report.analysis?.imageUrl].filter(Boolean);

    // Map items to get the actual string URL whether it's an object or a string
    const rawImages = rawImagesSource.map(img => (typeof img === "object" && img !== null ? img.url : img)).filter(Boolean);

    console.log("📸 Extracted original image URLs:", rawImages);

    const imageBuffers = [];
    for (const imgUrl of rawImages) {
      if (typeof imgUrl === "string" && imgUrl.startsWith("http")) {
        try {
          const response = await fetch(imgUrl);
          if (response.ok) {
            const arrayBuffer = await response.arrayBuffer();
            imageBuffers.push(Buffer.from(arrayBuffer));
          } else {
            console.log(`❌ Failed to fetch image URL: ${imgUrl} (Status: ${response.status})`);
          }
        } catch (imgErr) {
          console.error("❌ Image fetch error:", imgErr.message);
        }
      }
    }

    console.log(`📦 Successfully downloaded ${imageBuffers.length} original image(s) into buffers.`);

    // Generate AI Improvised Room Image Buffer using AI Image Generation Service
    let improvedImageBuffer = null;
    let improvedImageUrl = null;

    const imgResult = await generateIdealRoomImage(
      report.analysis?.idealRoomImagePrompt,
      {
        room: report.room,
        project: report.project,
        analysis: report.analysis,
        summary: report.summary,
      }
    );

    if (imgResult) {
      improvedImageBuffer = imgResult.buffer;
      improvedImageUrl = imgResult.url;
    }

    const reportData = {
      ...report.toObject(),
      roomName: report.room?.name || report.room?.roomName || "Study Room",
      projectName: report.project?.name || report.project?.projectName || "My Home Interior",
      imageBuffers: imageBuffers,
      imageBuffer: imageBuffers[0] || null, // Safely assigned original fallback buffer
      improvedImageBuffer: improvedImageBuffer || null,
      improvedImageUrl: improvedImageUrl || null,
    };

    console.log("📄 Generating PDF Report with AI Improvised Room Visual...");
    await createPdf(reportData, res);
    console.log("✅ PDF Generated Successfully");

    const io = getIO();
    if (io) {
      io.emit("pdf-generated", { roomId, reportId: report._id, status: "completed", message: "PDF report generated successfully." });
    }
  } catch (error) {
    console.error("PDF Generation Error", error);
    const io = getIO();
    if (io) {
      io.emit("pdf-generation-failed", { roomId: req.params.roomId, status: "failed", message: error.message });
    }
    if (!res.headersSent) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }
};