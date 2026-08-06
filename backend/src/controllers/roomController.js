import Room from "../models/Room.js";
import Project from "../models/Project.js";

import asyncHandler from "../middleware/asyncHandler.js";

// ======================================================
// @desc    Create New Room
// @route   POST /api/rooms
// @access  Private
// ======================================================

export const createRoom = asyncHandler(async (req, res) => {

  let {
    projectId,
    roomName,
    roomType,
    dimensions,
    direction,
    windows,
    doors,
  } = req.body;

  // =====================================
  // Validate Required Fields
  // =====================================

  if (
    !projectId ||
    !roomName ||
    !roomType ||
    !dimensions ||
    !direction
  ) {
    res.status(400);
    throw new Error("Please provide all required room details.");
  }

  // =====================================
  // Normalize Input
  // =====================================

  roomName = roomName.trim();

  // =====================================
  // Find Project
  // =====================================

  const project = await Project.findById(projectId);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  // =====================================
  // Ownership Check
  // =====================================

  if (project.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  // =====================================
  // Create Room
  // =====================================

  const room = await Room.create({
    project: projectId,
    roomName,
    roomType,
    dimensions,
    direction,
    windows,
    doors,
  });

  // =====================================
  // Response
  // =====================================

  return res.status(201).json({
    success: true,
    message: "Room created successfully.",
    room,
  });

});


// ======================================================
// @desc    Get All Rooms of a Project
// @route   GET /api/rooms/project/:projectId
// @access  Private
// ======================================================

export const getProjectRooms = asyncHandler(async (req, res) => {

  const { projectId } = req.params;

  const project = await Project.findById(projectId);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  if (project.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  const rooms = await Room.find({
    project: projectId,
  });

  return res.status(200).json({
    success: true,
    count: rooms.length,
    rooms,
  });

});


// ======================================================
// @desc    Get Single Room
// @route   GET /api/rooms/:id
// @access  Private
// ======================================================

export const getRoom = asyncHandler(async (req, res) => {

  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error("Room not found.");
  }

  const project = await Project.findById(room.project);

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
    room,
  });

});


// ======================================================
// @desc    Update Room
// @route   PUT /api/rooms/:id
// @access  Private
// ======================================================

export const updateRoom = asyncHandler(async (req, res) => {

  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error("Room not found.");
  }

  const project = await Project.findById(room.project);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  if (project.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  const updatedRoom = await Room.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  return res.status(200).json({
    success: true,
    message: "Room updated successfully.",
    room: updatedRoom,
  });

});


// ======================================================
// @desc    Delete Room
// @route   DELETE /api/rooms/:id
// @access  Private
// ======================================================

export const deleteRoom = asyncHandler(async (req, res) => {

  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error("Room not found.");
  }

  const project = await Project.findById(room.project);

  if (!project) {
    res.status(404);
    throw new Error("Project not found.");
  }

  if (project.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  await room.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Room deleted successfully.",
  });

});