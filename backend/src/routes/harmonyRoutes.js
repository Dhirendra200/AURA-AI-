import express from "express";

import protect from "../middleware/authMiddleware.js";

import { generateHarmonyReport } from "../controllers/harmonyController.js";

const router = express.Router();

// ======================================================
// Generate Harmony Report
// @route   POST /api/harmony/:roomId
// @access  Private
// ======================================================

router.post(
  "/:roomId",
  protect,
  generateHarmonyReport
);

export default router;