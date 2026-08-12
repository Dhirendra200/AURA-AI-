import mongoose from "mongoose";
import Room from "../models/Room.js";
import Project from "../models/Project.js";
import Analysis from "../models/Analysis.js";
import HarmonyReport from "../models/HarmonyReport.js";

import { analyzeRoom } from "../services/ai/analysisService.js";
import { calculateHarmony } from "../services/harmony/harmonyCalculator.js";
import { getIO } from "../socket/socketServer.js";

export const analyzeRoomImage = async (req, res) => {
  try {
    const { roomId } = req.params;

    if (!roomId || !mongoose.Types.ObjectId.isValid(roomId)) {
      return res.status(400).json({
        success: false,
        message: "Valid Room ID is required",
      });
    }

    // =====================================
    // Find Room
    // =====================================

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    // =====================================
    // Find Project
    // =====================================

    const project = await Project.findById(room.project);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // =====================================
    // Authorization
    // =====================================

    if (project.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // =====================================
    // Validate Uploaded Image
    // =====================================

    if (!room.images || room.images.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Upload a room image first.",
      });
    }

    const imageUrl = room.images[0].url;

    // =====================================
    // Socket Event - Analysis Started
    // =====================================

    const io = getIO();

    if (io) {
      io.emit("analysis-started", {
        roomId: room._id,
        status: "started",
        message: "AI analysis started.",
      });
    }

    console.log("🚀 AI Analysis Started");

    // =====================================
    // Gemini AI Analysis
    // =====================================

    const aiResult = await analyzeRoom(imageUrl, { room, project });

    // =====================================
    // Save Analysis
    // =====================================

    let analysis = await Analysis.findOne({
      room: room._id,
    });

    if (!analysis) {
      analysis = await Analysis.create({
        room: room._id,
        ...aiResult,
      });
    } else {
      Object.assign(analysis, aiResult);
      await analysis.save();
    }

    // =====================================
    // Sync Harmony Report
    // =====================================

    const harmonyResult = calculateHarmony(analysis, room);
    let harmony = await HarmonyReport.findOne({ room: room._id });
    if (!harmony) {
      await HarmonyReport.create({
        room: room._id,
        overallScore: harmonyResult.overallScore,
        scores: harmonyResult.scores,
        strengths: harmonyResult.strengths,
        improvements: harmonyResult.improvements,
      });
    } else {
      harmony.overallScore = harmonyResult.overallScore;
      harmony.scores = harmonyResult.scores;
      harmony.strengths = harmonyResult.strengths;
      harmony.improvements = harmonyResult.improvements;
      await harmony.save();
    }

    // =====================================
    // Update Room Status
    // =====================================

    room.status = "Analyzed";
    await room.save();

    // =====================================
    // Socket Event - Analysis Completed
    // =====================================

    if (io) {
      io.emit("analysis-complete", {
        roomId: room._id,
        analysisId: analysis._id,
        status: "completed",
        message: "AI analysis completed successfully.",
      });
    }

    console.log("✅ AI Analysis Completed");

    // =====================================
    // Response
    // =====================================

    return res.status(200).json({
      success: true,
      message: "Room analyzed successfully.",
      analysis,
    });

  } catch (error) {

    console.error("AI Analysis Error");
    console.error(error);

    // =====================================
    // Socket Event - Analysis Failed
    // =====================================

    const io = getIO();

    if (io) {
      io.emit("analysis-failed", {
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