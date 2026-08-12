import "dotenv/config";

import http from "http";

import app from "./app.js";

import connectDB from "./config/database.js";
import validateEnv from "./config/validateEnv.js";

import { initializeSocket } from "./socket/socketServer.js";

import User from "./models/User.js";
import Project from "./models/Project.js";


// ======================================================
// Validate Environment Variables
// ======================================================

validateEnv();

// ======================================================
// Connect Database
// ======================================================

await connectDB();

// ======================================================
// Create HTTP Server
// ======================================================

const server = http.createServer(app);

// ======================================================
// Initialize Socket.IO
// ======================================================

initializeSocket(server);

// AI routes are handled by aiRoutes.js mounted in app.js at /api/ai
// No inline handler needed here — having both causes route conflicts.

// ======================================================
// Start Server
// ======================================================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {

  console.log("\n========================================");
  console.log("🚀 AURA Backend Started Successfully");
  console.log("========================================");
  console.log(`🌐 Server : http://localhost:${PORT}`);
  console.log(`📦 Database : Connected`);
  console.log(`🔌 Socket.IO : Initialized`);
  console.log(`🤖 AI Model : ${process.env.GOOGLE_AI_MODEL}`);
  console.log("========================================\n");

});

// ======================================================
// Model Verification (Development Only)
// ======================================================

if (process.env.NODE_ENV === "development") {

  console.log("Registered Models:");
  console.log("•", User.modelName);
  console.log("•", Project.modelName);

}