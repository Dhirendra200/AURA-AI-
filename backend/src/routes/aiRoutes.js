import express from "express";
import multer from "multer";
import { generateDescription, generateDesign, generateVastuAnalysis } from "../controllers/aiController.js";

// Configure multer for handling file uploads in memory
const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.post("/generate-description", generateDescription);
router.post("/generate-design", upload.single("roomImage"), generateDesign);
router.post("/vastu-analysis", upload.single("roomImage"), generateVastuAnalysis);

export default router;