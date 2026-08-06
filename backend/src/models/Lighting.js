import mongoose from "mongoose";

const lightingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    roomTypes: [String],

    styles: [String],

    budgets: [String],

    category: {
      type: String,
      enum: [
        "Ambient",
        "Task",
        "Accent",
        "Natural"
      ],
      required: true,
    },

    colorTemperature: {
      type: String,
      enum: [
        "2700K",
        "3000K",
        "4000K",
        "5000K",
        "6500K"
      ],
    },

    placement: [String],

    benefits: [String],

    energySavingTip: String,

    description: String,

    isRecommended: {
      type: Boolean,
      default: true,
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Lighting",
  lightingSchema
);