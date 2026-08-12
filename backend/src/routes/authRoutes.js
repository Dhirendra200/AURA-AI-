import express from "express";

import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import { authLimiter } from "../middleware/rateLimiter.js";

import {
  registerValidator,
  loginValidator,
} from "../validators/authValidator.js";

const router = express.Router();

// ======================================================
// Public Routes
// ======================================================

router.post(
  "/register",
  authLimiter,
  registerValidator,
  validate,
  registerUser
);

router.post(
  "/login",
  authLimiter,
  loginValidator,
  validate,
  loginUser
);

// ======================================================
// Private Routes
// ======================================================

router.get("/me", protect, getProfile);
router.get("/profile", protect, getProfile);

router.put("/me", protect, updateProfile);
router.put("/profile", protect, updateProfile);

export default router;