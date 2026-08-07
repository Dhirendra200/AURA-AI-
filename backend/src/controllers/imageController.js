import Room from "../models/Room.js";
import Project from "../models/Project.js";

import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../services/cloudinaryService.js";

import asyncHandler from "../middleware/asyncHandler.js";
import { getIO } from "../socket/socketServer.js";

// ======================================================
// @desc    Upload Room Image
// @route   POST /api/images/upload/:roomId
// @access  Private
// ======================================================

export const uploadRoomImage = asyncHandler(async (req, res) => {
  const { roomId } = req.params;

  // =====================================
  // Validate Uploaded File
  // =====================================

  if (!req.file) {
    res.status(400);
    throw new Error("Please upload an image.");
  }

  // =====================================
  // Find Room
  // =====================================

  const room = await Room.findById(roomId);

  if (!room) {
    res.status(404);
    throw new Error("Room not found.");
  }

  // =====================================
  // Find Project
  // =====================================

  const project = await Project.findById(room.project);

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
  // Upload Image to Cloudinary
  // =====================================

  const result = await uploadToCloudinary(
    req.file.buffer,
    "aura/rooms",
  );

  // =====================================
  // Save Image
  // =====================================

  room.images.push({
    url: result.secure_url,
    publicId: result.public_id,
    uploadedAt: new Date(),
  });

  await room.save();

  // =====================================
  // Socket Event
  // =====================================

  const io = getIO();

  if (io) {
    io.emit("image-uploaded", {
      roomId: room._id,
      image: room.images.at(-1),
      status: "completed",
    });
  }

  // =====================================
  // Response
  // =====================================

  res.status(201).json({
    success: true,
    message: "Image uploaded successfully.",
    image: room.images.at(-1),
  });
});

// ======================================================
// @desc    Get All Room Images
// @route   GET /api/images/:roomId
// @access  Private
// ======================================================

export const getRoomImages = asyncHandler(async (req, res) => {
  const { roomId } = req.params;

  const room = await Room.findById(roomId);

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

  res.status(200).json({
    success: true,
    count: room.images.length,
    images: room.images,
  });
});

// ======================================================
// @desc    Delete Room Image
// @route   DELETE /api/images/:roomId/:imageId
// @access  Private
// ======================================================

export const deleteRoomImage = asyncHandler(async (req, res) => {
  const { roomId, imageId } = req.params;

  const room = await Room.findById(roomId);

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

  const image = room.images.id(imageId);

  if (!image) {
    res.status(404);
    throw new Error("Image not found.");
  }

  // =====================================
  // Delete from Cloudinary
  // =====================================

  await deleteFromCloudinary(image.publicId);

  // =====================================
  // Remove from MongoDB
  // =====================================

  room.images.pull(imageId);

  await room.save();

  // =====================================
  // Socket Event
  // =====================================

  const io = getIO();

  if (io) {
    io.emit("image-deleted", {
      roomId,
      imageId,
    });
  }

  // =====================================
  // Response
  // =====================================

  res.status(200).json({
    success: true,
    message: "Image deleted successfully.",
  });
});