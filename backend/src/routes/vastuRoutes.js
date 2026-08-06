import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  generateVastuInsights,
} from "../controllers/vastuController.js";

const router = express.Router();

// ======================================================
// Generate Vastu Recommendations
// @route   GET /api/vastu/:roomId
// @access  Private
// ======================================================

router.get(
  "/:roomId",
  protect,
  generateVastuInsights
);

export default router;