import Room from "../models/Room.js";
import Analysis from "../models/Analysis.js";

import asyncHandler from "../middleware/asyncHandler.js";

import { getVastuRecommendations } from "../services/vastu/vastuEngine.js";
import { buildRecommendations } from "../services/vastu/vastuRecommendation.js";

// ======================================================
// @desc    Generate Vastu Recommendations
// @route   GET /api/vastu/:roomId
// @access  Private
// ======================================================

export const generateVastuInsights = asyncHandler(async (req, res) => {

  const { roomId } = req.params;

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
  // Load Vastu Rules
  // =====================================

  const rules = await getVastuRecommendations(
    analysis.roomType
  );

  // =====================================
  // Generate Recommendations
  // =====================================

  const recommendations = buildRecommendations(rules);

  // =====================================
  // Response
  // =====================================

  return res.status(200).json({
    success: true,
    count: recommendations.length,
    recommendations,
  });

});