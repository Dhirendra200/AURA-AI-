import Project from "../models/Project.js";
import asyncHandler from "../middleware/asyncHandler.js";

// ======================================================
// @desc    Create New Project
// @route   POST /api/projects
// @access  Private
// ======================================================

export const createProject = asyncHandler(async (req, res) => {

  let {
    projectName,
    description,
    budget,
    interiorStyle,
    roomCount,
    coverImage,
  } = req.body;

  // =====================================
  // Validate Required Fields
  // =====================================

  if (!projectName || !budget || !interiorStyle) {
    res.status(400);
    throw new Error(
      "Project name, budget and interior style are required."
    );
  }

  // =====================================
  // Normalize Input
  // =====================================

  projectName = projectName.trim();

  // Clamp to schema maxlength — guards against AI-generated overflows
  description = (description?.trim() || "").slice(0, 500);

  // =====================================
  // Create Project
  // =====================================

  const project = await Project.create({
    user: req.user._id,
    projectName,
    description,
    budget,
    interiorStyle,
    roomCount,
    coverImage,
  });

  // =====================================
  // Response
  // =====================================

  return res.status(201).json({
    success: true,
    message: "Project created successfully.",
    project,
  });

});


// ======================================================
// @desc    Get All Projects
// @route   GET /api/projects
// @access  Private
// ======================================================

// ======================================================
// @desc    Get All Projects
// @route   GET /api/projects
// @access  Private
// ======================================================

export const getProjects = asyncHandler(async (req, res) => {
  // Disable caching to prevent 304 Not Modified stale data
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");

  const projects = await Project.find({
    user: req.user._id,
  }).sort({
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    count: projects.length,
    projects,
  });
});


// ======================================================
// @desc    Get Single Project
// @route   GET /api/projects/:id
// @access  Private
// ======================================================

export const getProjectById = asyncHandler(async (req, res) => {

  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  if (project.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  return res.status(200).json({
    success: true,
    project,
  });

});


// ======================================================
// @desc    Update Project
// @route   PUT /api/projects/:id
// @access  Private
// ======================================================

export const updateProject = asyncHandler(async (req, res) => {

  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  if (project.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  const updatedProject = await Project.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  return res.status(200).json({
    success: true,
    message: "Project updated successfully.",
    project: updatedProject,
  });

});


// ======================================================
// @desc    Delete Project
// @route   DELETE /api/projects/:id
// @access  Private
// ======================================================

export const deleteProject = asyncHandler(async (req, res) => {

  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  if (project.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  await project.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Project deleted successfully.",
  });

});