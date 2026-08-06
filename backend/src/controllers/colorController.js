import Room from "../models/Room.js";
import Project from "../models/Project.js";
import Analysis from "../models/Analysis.js";

import asyncHandler from "../middleware/asyncHandler.js";

import { getBudgetCategory } from "../utils/budgetHelper.js";

import { getColorRecommendations } from "../services/color/colorEngine.js";
import { rankPalettes } from "../services/color/paletteMatcher.js";

// ======================================================
// @desc    Get Color Recommendations
// @route   GET /api/colors/:roomId
// @access  Private
// ======================================================

export const recommendColors = asyncHandler(async (req, res) => {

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
  // Find Project
  // =====================================

  const project = await Project.findById(room.project);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  // =====================================
  // Find AI Analysis
  // =====================================

  const analysis = await Analysis.findOne({
    room: room._id,
  });

  if (!analysis) {
    res.status(404);
    throw new Error("Run AI analysis first.");
  }

  // =====================================
  // Convert Budget to Category
  // =====================================

  const budgetCategory = getBudgetCategory(project.budget);

  // =====================================
  // Debug Logs
  // =====================================

  if (process.env.NODE_ENV === "development") {

    console.log("\n========== COLOR ENGINE ==========");
    console.log("Room Type       :", analysis.roomType);
    console.log("Project Style   :", project.interiorStyle);
    console.log("Detected Style  :", analysis.interiorStyle);
    console.log("Budget Amount   :", project.budget);
    console.log("Budget Category :", budgetCategory);
    console.log("==================================\n");

  }

  // =====================================
  // Get Recommendations
  // =====================================

  let palettes = await getColorRecommendations(
    analysis.roomType,
    project.interiorStyle,
    budgetCategory,
  );

  // =====================================
  // Rank Recommendations
  // =====================================

  palettes = rankPalettes(palettes);

  // =====================================
  // Response
  // =====================================

  return res.status(200).json({
    success: true,
    count: palettes.length,
    palettes,
  });

});