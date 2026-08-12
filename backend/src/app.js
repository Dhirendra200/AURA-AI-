import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";
import multer from "multer";
import analysisRoutes from "./routes/analysisRoutes.js";
import harmonyRoutes from "./routes/harmonyRoutes.js";
import vastuRoutes from "./routes/vastuRoutes.js";
import colorRoutes from "./routes/colorRoutes.js";
import lightingRoutes from "./routes/lightingRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import pdfRoutes from "./routes/pdfRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import aiRoutes from "./routes/aiRoutes.js";

import chatRoutes from "./routes/chatRoutes.js";
const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/harmony", harmonyRoutes);
app.use("/api/vastu", vastuRoutes);
app.use("/api/colors", colorRoutes);
app.use("/api/lighting", lightingRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/ai", aiRoutes);


app.use("/api/pdf", pdfRoutes);

app.use("/api/chat", chatRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to AURA API v1.0.0",
  });
});




app.use(errorHandler);

export default app;
