import express from "express";

import protect from "../middleware/authMiddleware.js";

import { recommendColors } from "../controllers/colorController.js";

const router = express.Router();

// ======================================================
// Get Color Recommendations
// @route   GET /api/colors/:roomId
// @access  Private
// ======================================================

router.get(
  "/:roomId",
  protect,
  recommendColors
);

export default router;