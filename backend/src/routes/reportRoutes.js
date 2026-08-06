import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  generateReport,
} from "../controllers/reportController.js";

const router = express.Router();

// ======================================================
// Generate Smart Report
// @route   POST /api/report/:roomId
// @access  Private
// ======================================================

router.post(
  "/:roomId",
  protect,
  generateReport
);

export default router;