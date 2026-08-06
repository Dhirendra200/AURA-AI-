import express from "express";

import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import { uploadRoomImage } from "../controllers/imageController.js";

const router = express.Router();

// ======================================================
// Upload Room Image
// @route   POST /api/images/upload/:roomId
// @access  Private
// ======================================================

router.post(
  "/upload/:roomId",
  protect,
  upload.single("image"),
  uploadRoomImage
);

router.get(
    "/:roomId",
    protect,
    getRoomImages,
);

router.delete(
    "/:roomId/:imageId",
    protect,
    deleteRoomImage,
);

export default router;