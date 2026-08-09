import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  generateReport,
} from "../controllers/reportController.js";

import { downloadReportPDF } from "../controllers/pdfController.js";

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

router.get("/pdf/:roomId", protect, downloadReportPDF);

export default router;