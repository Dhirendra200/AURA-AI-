import dotenv from "dotenv";
import connectDB from "../config/database.js";
import ColorPalette from "../models/ColorPalette.js";

dotenv.config();

const colorPalettes = [
  {
    name: "Warm Minimalist",
    style: "Modern",
    roomTypes: ["Bedroom", "Living Room"],
    budgets: ["Medium", "High"],
    mood: "Calm",
    primaryColors: ["#F8F5F2", "#DCC7AA"],
    secondaryColors: ["#B08968"],
    accentColors: ["#7F5539"],
    description: "Soft warm neutral palette.",
    isRecommended: true,
  },

  {
    name: "Nordic White",
    style: "Scandinavian",
    roomTypes: ["Bedroom", "Living Room"],
    budgets: ["Low", "Medium"],
    mood: "Peaceful",
    primaryColors: ["#FFFFFF", "#F2F2F2"],
    secondaryColors: ["#D9D9D9"],
    accentColors: ["#A8C3BC"],
    description: "Bright Scandinavian palette.",
    isRecommended: true,
  },

  {
    name: "Earthy Harmony",
    style: "Traditional",
    roomTypes: ["Living Room", "Bedroom"],
    budgets: ["Medium"],
    mood: "Warm",
    primaryColors: ["#E8DCC4", "#D2B48C"],
    secondaryColors: ["#A67B5B"],
    accentColors: ["#6F4E37"],
    description: "Inspired by Indian earthy interiors.",
    isRecommended: true,
  },

  {
    name: "Luxury Gold",
    style: "Luxury",
    roomTypes: ["Living Room"],
    budgets: ["High"],
    mood: "Elegant",
    primaryColors: ["#F5F5F5", "#E5E4E2"],
    secondaryColors: ["#C5A880"],
    accentColors: ["#B8860B"],
    description: "Luxury cream and gold palette.",
    isRecommended: true,
  },

  {
    name: "Japandi Calm",
    style: "Japandi",
    roomTypes: ["Bedroom", "Study Room"],
    budgets: ["Medium"],
    mood: "Relaxed",
    primaryColors: ["#EFE8DC", "#D8CAB8"],
    secondaryColors: ["#B8A48C"],
    accentColors: ["#6E6259"],
    description: "Soft Japanese + Scandinavian palette.",
    isRecommended: true,
  }
];

const seedColors = async () => {
  try {
    await connectDB();

    await ColorPalette.deleteMany();

    await ColorPalette.insertMany(colorPalettes);

    console.log("✅ Color palettes seeded successfully.");

    process.exit();

  } catch (error) {

    console.error(error);

    process.exit(1);

  }
};

seedColors();