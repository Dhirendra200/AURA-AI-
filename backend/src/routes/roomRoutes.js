import express from "express";

import {
  createRoom,
  getProjectRooms,
  getRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";

import {
  createRoomValidator,
  updateRoomValidator,
} from "../validators/roomValidator.js";

const router = express.Router();

// ======================================================
// Create Room
// ======================================================

router.post("/", protect, createRoomValidator, validate, createRoom);

// ======================================================
// Get All Rooms of a Project
// ======================================================

router.get("/project/:projectId", protect, getProjectRooms);

// ======================================================
// Single Room Operations
// ======================================================

router
  .route("/:id")

  .get(protect, getRoom)

  .put(protect, updateRoomValidator, validate, updateRoom)

  .delete(protect, deleteRoom);

export default router;
