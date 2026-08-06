import mongoose from "mongoose";

const colorPaletteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    style: {
      type: String,
      required: true,
      index: true,
    },

    roomTypes: [
      {
        type: String,
      },
    ],

    budgets: [
      {
        type: String,
      },
    ],

    mood: {
      type: String,
    },

    primaryColors: [String],

    secondaryColors: [String],

    accentColors: [String],

    description: String,

    previewImage: String,

    isRecommended: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "ColorPalette",
  colorPaletteSchema
);