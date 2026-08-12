import mongoose from "mongoose";
import Room from "../models/Room.js";
import Analysis from "../models/Analysis.js";
import HarmonyReport from "../models/HarmonyReport.js";

import asyncHandler from "../middleware/asyncHandler.js";

import { calculateHarmony } from "../services/harmony/harmonyCalculator.js";

// ======================================================
// @desc    Generate Harmony Report
// @route   POST /api/harmony/:roomId
// @access  Private
// ======================================================

export const generateHarmonyReport = asyncHandler(async (req, res) => {
  const { roomId } = req.params;

  if (!roomId || !mongoose.Types.ObjectId.isValid(roomId)) {
    res.status(400);
    throw new Error("Valid Room ID is required.");
  }

  // =====================================
  // Find Room
  // =====================================

  const room = await Room.findById(roomId);

  if (!room) {
    res.status(404);
    throw new Error("Room not found.");
  }

  // =====================================
  // Get AI Analysis
  // =====================================

  const analysis = await Analysis.findOne({
    room: room._id,
  });

  if (!analysis) {
    res.status(404);
    throw new Error("Run AI analysis first.");
  }

  // =====================================
  // Calculate Harmony
  // =====================================

  const harmonyResult = calculateHarmony(analysis, room);

  // =====================================
  // Create / Update Harmony Report
  // =====================================

  let report = await HarmonyReport.findOne({
    room: room._id,
  });

  if (!report) {

    report = await HarmonyReport.create({
      room: room._id,
      overallScore: harmonyResult.overallScore,
      scores: harmonyResult.scores,
      strengths: harmonyResult.strengths,
      improvements: harmonyResult.improvements,
    });

  } else {

    report.overallScore = harmonyResult.overallScore;
    report.scores = harmonyResult.scores;
    report.strengths = harmonyResult.strengths;
    report.improvements = harmonyResult.improvements;

    await report.save();

  }

  // =====================================
  // Response
  // =====================================

  return res.status(200).json({
    success: true,
    message: "Harmony report generated successfully.",
    harmony: report,
  });

});