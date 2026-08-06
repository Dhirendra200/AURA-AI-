import mongoose from "mongoose";

const furnitureSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    roomTypes: [
      {
        type: String,
      },
    ],

    styles: [
      {
        type: String,
      },
    ],

    budgets: [
      {
        type: String,
      },
    ],

    category: {
      type: String,
      required: true,
    },

    material: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    recommendations: [
      {
        type: String,
      },
    ],

    isRecommended: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Furniture", furnitureSchema);
