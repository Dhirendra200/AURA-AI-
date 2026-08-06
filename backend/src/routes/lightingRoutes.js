import express from "express";

import protect from "../middleware/authMiddleware.js";

import { recommendLighting } from "../controllers/lightingController.js";

const router = express.Router();

// ======================================================
// Get Lighting Recommendations
// @route   GET /api/lighting/:roomId
// @access  Private
// ======================================================

router.get(
  "/:roomId",
  protect,
  recommendLighting
);

export default router;