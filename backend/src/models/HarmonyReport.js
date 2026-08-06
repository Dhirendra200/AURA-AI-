import mongoose from "mongoose";

const harmonyReportSchema = new mongoose.Schema(
  {
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
      unique: true,
    },

    overallScore: {
      type: Number,
      min: 0,
      max: 100,
    },

    scores: {
      naturalLight: Number,
      ventilation: Number,
      furniturePlacement: Number,
      colorHarmony: Number,
      accessibility: Number,
      spaceBalance: Number,
      vastuAlignment: Number,
    },

    strengths: [String],

    improvements: [String],

    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "HarmonyReport",
  harmonyReportSchema
);