import mongoose from "mongoose";

const smartReportSchema = new mongoose.Schema(
  {
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
      unique: true,
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    analysis: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    harmony: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    furniture: [
      {
        type: mongoose.Schema.Types.Mixed,
      },
    ],

    colors: [
      {
        type: mongoose.Schema.Types.Mixed,
      },
    ],

    lighting: [
      {
        type: mongoose.Schema.Types.Mixed,
      },
    ],

    vastu: [
      {
        type: mongoose.Schema.Types.Mixed,
      },
    ],

    summary: {
      type: String,
    },

    overallScore: {
      type: Number,
      min: 0,
      max: 100,
    },

    improvedImageUrl: {
      type: String,
      default: "",
    },

    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("SmartReport", smartReportSchema);
