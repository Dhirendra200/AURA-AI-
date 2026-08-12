import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
    },

    profileImage: {
      type: String,
      default: "",
    },

    avatarUrl: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    preferences: {
      preferredStyle: {
        type: String,
        default: "",
      },

      preferredBudget: {
        type: Number,
        default: 0,
      },

      language: {
        type: String,
        default: "English",
      },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);