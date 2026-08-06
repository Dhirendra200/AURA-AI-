import express from "express";

import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  uploadRoomImage,
  getRoomImages,
  deleteRoomImage,
} from "../controllers/imageController.js";

const router = express.Router();

// ======================================================
// Upload Room Image
// POST /api/images/upload/:roomId
// Private
// ======================================================

router.post(
  "/upload/:roomId",
  protect,
  upload.single("image"),
  uploadRoomImage,
);

// ======================================================
// Get All Images of a Room
// GET /api/images/:roomId
// Private
// ======================================================

router.get(
  "/:roomId",
  protect,
  getRoomImages,
);

// ======================================================
// Delete Room Image
// DELETE /api/images/:roomId/:imageId
// Private
// ======================================================

router.delete(
  "/:roomId/:imageId",
  protect,
  deleteRoomImage,
);

export default router;