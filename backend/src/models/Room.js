import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    roomName: {
      type: String,
      required: true,
      trim: true,
    },

    roomType: {
      type: String,
      enum: [
        "Bedroom",
        "Living Room",
        "Kitchen",
        "Dining Room",
        "Bathroom",
        "Study Room",
        "Balcony",
        "Office",
      ],
      required: true,
    },

    dimensions: {
      length: {
        type: Number,
        required: true,
        min: 1,
      },

      width: {
        type: Number,
        required: true,
        min: 1,
      },

      height: {
        type: Number,
        required: true,
        min: 1,
      },
    },

    direction: {
      type: String,
      enum: [
        "North",
        "North-East",
        "East",
        "South-East",
        "South",
        "South-West",
        "West",
        "North-West",
      ],
      required: true,
    },

    windows: {
      type: Number,
      default: 0,
      min: 0,
    },

    doors: {
      type: Number,
      default: 1,
      min: 1,
    },

    images: [
      {
        url: {
          type: String,
          required: true,
        },

        publicId: {
          type: String,
          required: true,
        },

        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    status: {
      type: String,
      enum: ["Pending Analysis", "Analyzed"],
      default: "Pending Analysis",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Room", roomSchema);
