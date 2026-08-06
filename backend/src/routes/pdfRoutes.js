import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  generatePdfReport,
} from "../controllers/pdfController.js";

const router = express.Router();

// ======================================================
// Download Smart Report PDF
// @route   GET /api/pdf/:roomId
// @access  Private
// ======================================================

router.get(
  "/:roomId",
  protect,
  generatePdfReport
);

export default router;