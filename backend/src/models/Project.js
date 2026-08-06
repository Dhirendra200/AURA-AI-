import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    // Owner of the project
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Project Name
    projectName: {
      type: String,
      required: [true, "Project name is required"],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    // Optional description
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    // Current project status
    status: {
      type: String,
      enum: ["Draft", "In Progress", "Completed", "Archived"],
      default: "Draft",
    },

    // User's total budget
    budget: {
      type: Number,
      required: [true, "Budget is required"],
      min: 0,
    },

    // Selected interior design style
    interiorStyle: {
      type: String,
      enum: [
        "Modern",
        "Minimalist",
        "Contemporary",
        "Scandinavian",
        "Industrial",
        "Traditional",
        "Bohemian",
        "Japandi",
      ],
      required: [true, "Interior style is required"],
    },

    // Number of rooms in this project
    roomCount: {
      type: Number,
      default: 1,
      min: 1,
    },

    // Cover image for dashboard
    coverImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Project", projectSchema);