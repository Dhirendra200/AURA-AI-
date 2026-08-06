import mongoose from "mongoose";

const vastuKnowledgeSchema = new mongoose.Schema(
  {
    roomType: {
      type: String,
      required: true,
      index: true,
    },

    preferredDirections: [
      {
        type: String,
      },
    ],

    avoidDirections: [
      {
        type: String,
      },
    ],

    traditionalInsight: {
      type: String,
      required: true,
    },

    modernInterpretation: {
      type: String,
      required: true,
    },

    priority: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium",
    },

    suggestions: [String],

    educationalNotes: String,

    tags: [String],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("VastuKnowledge", vastuKnowledgeSchema);
