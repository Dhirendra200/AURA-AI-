import dotenv from "dotenv";
import connectDB from "../config/database.js";
import Lighting from "../models/Lighting.js";

dotenv.config();

const lightingData = [
  {
    name: "Warm Ambient LED",
    roomTypes: ["Bedroom"],
    styles: ["Modern", "Minimalist", "Japandi"],
    budgets: ["Medium", "High"],
    category: "Ambient",
    colorTemperature: "2700K",
    placement: [
      "False Ceiling",
      "Ceiling Center"
    ],
    benefits: [
      "Creates a relaxing atmosphere",
      "Comfortable for evening use"
    ],
    energySavingTip: "Use dimmable LED fixtures.",
    description: "Warm ambient ceiling lighting for bedrooms.",
    isRecommended: true
  },

  {
    name: "Reading Lamp",
    roomTypes: ["Bedroom"],
    styles: ["Modern", "Contemporary"],
    budgets: ["Low", "Medium", "High"],
    category: "Task",
    colorTemperature: "3000K",
    placement: [
      "Bedside Table"
    ],
    benefits: [
      "Ideal for reading",
      "Reduces eye strain"
    ],
    energySavingTip: "Use LED reading lamps.",
    description: "Focused bedside lighting.",
    isRecommended: true
  },

  {
    name: "Cove Ceiling Light",
    roomTypes: ["Living Room"],
    styles: ["Modern", "Contemporary"],
    budgets: ["Medium", "High"],
    category: "Ambient",
    colorTemperature: "3000K",
    placement: [
      "False Ceiling Cove"
    ],
    benefits: [
      "Soft indirect lighting",
      "Premium appearance"
    ],
    energySavingTip: "Install LED strip lighting.",
    description: "Elegant cove lighting.",
    isRecommended: true
  },

  {
    name: "Pendant Dining Light",
    roomTypes: ["Dining Room"],
    styles: ["Scandinavian", "Modern"],
    budgets: ["Medium", "High"],
    category: "Accent",
    colorTemperature: "3000K",
    placement: [
      "Above Dining Table"
    ],
    benefits: [
      "Highlights dining space",
      "Creates warm ambience"
    ],
    energySavingTip: "Use LED pendant fixtures.",
    description: "Modern dining pendant light.",
    isRecommended: true
  },

  {
    name: "Under Cabinet LED",
    roomTypes: ["Kitchen"],
    styles: ["Modern", "Minimalist"],
    budgets: ["Low", "Medium"],
    category: "Task",
    colorTemperature: "4000K",
    placement: [
      "Below Upper Cabinets"
    ],
    benefits: [
      "Improves food preparation visibility"
    ],
    energySavingTip: "Motion sensor LED strips.",
    description: "Task lighting for kitchen counters.",
    isRecommended: true
  },

  {
    name: "Mirror Vanity Light",
    roomTypes: ["Bathroom"],
    styles: ["Modern", "Contemporary"],
    budgets: ["Medium"],
    category: "Task",
    colorTemperature: "5000K",
    placement: [
      "Above Mirror"
    ],
    benefits: [
      "Accurate facial lighting"
    ],
    energySavingTip: "Use moisture-resistant LEDs.",
    description: "Bathroom vanity lighting.",
    isRecommended: true
  },

  {
    name: "Desk Study Lamp",
    roomTypes: ["Study Room"],
    styles: ["Modern", "Minimalist"],
    budgets: ["Low", "Medium"],
    category: "Task",
    colorTemperature: "4000K",
    placement: [
      "Study Desk"
    ],
    benefits: [
      "Improves concentration"
    ],
    energySavingTip: "LED desk lamp with brightness control.",
    description: "Study room task lighting.",
    isRecommended: true
  },

  {
    name: "Natural Daylight Enhancement",
    roomTypes: [
      "Bedroom",
      "Living Room",
      "Study Room"
    ],
    styles: [
      "Modern",
      "Scandinavian",
      "Japandi"
    ],
    budgets: [
      "Low",
      "Medium",
      "High"
    ],
    category: "Natural",
    colorTemperature: "6500K",
    placement: [
      "Windows"
    ],
    benefits: [
      "Improves daylight",
      "Reduces electricity usage"
    ],
    energySavingTip: "Use sheer curtains to maximize daylight.",
    description: "Natural lighting optimization.",
    isRecommended: true
  }
];

const seedLighting = async () => {
  try {

    await connectDB();

    await Lighting.deleteMany();

    await Lighting.insertMany(lightingData);

    console.log("✅ Lighting library seeded successfully.");

    process.exit();

  } catch (error) {

    console.error(error);

    process.exit(1);

  }
};

seedLighting();