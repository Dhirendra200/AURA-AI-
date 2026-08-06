import express from "express";

import protect from "../middleware/authMiddleware.js";

import { analyzeRoomImage } from "../controllers/analysisController.js";
import { aiLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

// ======================================================
// Analyze Room Image
// @route   POST /api/analysis/:roomId
// @access  Private
// ======================================================

router.post(
  "/:roomId",
  protect,
  aiLimiter,
  analyzeRoomImage
);

export default router;