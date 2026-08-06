import express from "express";

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";

import {
  createProjectValidator,
  updateProjectValidator,
} from "../validators/projectValidator.js";

const router = express.Router();

// ======================================================
// Create Project
// ======================================================

router.post(
  "/",
  protect,
  createProjectValidator,
  validate,
  createProject
);

// ======================================================
// Get All Projects
// ======================================================

router.get(
  "/",
  protect,
  getProjects
);

// ======================================================
// Get Single Project
// ======================================================

router.get(
  "/:id",
  protect,
  getProjectById
);

// ======================================================
// Update Project
// ======================================================

router.put(
  "/:id",
  protect,
  updateProjectValidator,
  validate,
  updateProject
);

// ======================================================
// Delete Project
// ======================================================

router.delete(
  "/:id",
  protect,
  deleteProject
);

export default router;