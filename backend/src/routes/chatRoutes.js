import express from "express";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";

import { chatWithAura } from "../controllers/chatController.js";

import { aiLimiter } from "../middleware/rateLimiter.js";

import {
  chatValidator,
} from "../validators/chatValidator.js";

const router = express.Router();

// ======================================================
// Chat with AURA AI
// @route   POST /api/chat/:roomId
// @access  Private
// ======================================================

router.post(
  "/:roomId",
  protect,
  aiLimiter,
  chatValidator,
  validate,
  chatWithAura
);

export default router;