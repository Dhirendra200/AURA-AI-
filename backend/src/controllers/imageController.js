import Room from "../models/Room.js";
import Project from "../models/Project.js";

import uploadToCloudinary from "../services/cloudinaryService.js";

import asyncHandler from "../middleware/asyncHandler.js";

import { getIO } from "../socket/socketServer.js";

// ======================================================
// @desc    Upload Room Image
// @route   POST /api/images/:roomId
// @access  Private
// ======================================================

export const uploadRoomImage = asyncHandler(async (req, res) => {

  const { roomId } = req.params;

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
  // Validate Uploaded File
  // =====================================

  if (!req.file) {
    res.status(400);
    throw new Error("Please upload an image.");
  }

  console.log("📤 Uploading image to Cloudinary...");

  // =====================================
  // Upload Image
  // =====================================

  const result = await uploadToCloudinary(
    req.file.buffer,
    "aura/rooms"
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

  console.log("✅ Image Uploaded Successfully");

  // =====================================
  // Socket Event
  // =====================================

  const io = getIO();

  if (io) {
    io.emit("image-uploaded", {
      roomId: room._id,
      imageUrl: result.secure_url,
      status: "completed",
      message: "Room image uploaded successfully.",
    });
  }

  // =====================================
  // Response
  // =====================================

  return res.status(200).json({
    success: true,
    message: "Image uploaded successfully.",
    image: room.images.at(-1),
  });

});

export const getRoomImages = asyncHandler(async (req, res) => {

    const { roomId } = req.params;

    const room = await Room.findById(roomId);

    if (!room) {
        res.status(404);
        throw new Error("Room not found.");
    }

    res.status(200).json({
        success: true,
        images: room.images
    });

});

export const deleteRoomImage = asyncHandler(async (req, res) => {

    const { roomId, imageId } = req.params;

    const room = await Room.findById(roomId);

    if (!room) {
        res.status(404);
        throw new Error("Room not found.");
    }

    const image = room.images.id(imageId);

    if (!image) {
        res.status(404);
        throw new Error("Image not found.");
    }

    await cloudinary.uploader.destroy(image.publicId);

    room.images.pull(imageId);

    await room.save();

    res.status(200).json({
        success: true,
        message: "Image deleted successfully."
    });

});