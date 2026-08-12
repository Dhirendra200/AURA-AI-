import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
      unique: true,
    },

    roomType: String,

    interiorStyle: String,

    colors: [String],

    furniture: [String],

    lighting: {
      natural: String,
      artificial: String,
    },

    strengths: [String],

    improvements: [String],

    vastuRecommendations: [
      {
        recommendation: String,
        traditionalPerspective: String,
        modernPerspective: String,
      },
    ],

    harmonyScore: {
      type: Number,
      default: 0,
    },

    aiSummary: String,

    idealRoomImagePrompt: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Analysis", analysisSchema);