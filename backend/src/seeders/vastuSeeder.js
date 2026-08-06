import mongoose from "mongoose";
import dotenv from "dotenv";

import connectDB from "../config/database.js";
import VastuKnowledge from "../models/VastuKnowledge.js";

dotenv.config();

const vastuData = [
  {
    roomType: "Bedroom",
    preferredDirections: ["South-West"],
    avoidDirections: ["North-East"],
    traditionalInsight:
      "The South-West direction is traditionally associated with stability and restful living.",
    modernInterpretation:
      "Placing the bed against a solid wall in this area can improve room balance and circulation.",
    priority: "High",
    suggestions: [
      "Keep the headboard against a solid wall.",
      "Use warm neutral colors.",
      "Avoid mirrors directly facing the bed."
    ],
    educationalNotes:
      "These suggestions combine traditional Vastu principles with modern interior design practices.",
    tags: ["bedroom", "sleep", "stability"]
  },

  {
    roomType: "Living Room",
    preferredDirections: ["North", "East"],
    avoidDirections: [],
    traditionalInsight:
      "The living room is traditionally encouraged to receive natural light and openness.",
    modernInterpretation:
      "Well-lit living spaces create a welcoming atmosphere and improve visual comfort.",
    priority: "Medium",
    suggestions: [
      "Use comfortable seating.",
      "Allow natural daylight.",
      "Avoid blocking windows."
    ],
    educationalNotes:
      "Natural light and open circulation improve usability and comfort.",
    tags: ["living", "family"]
  },

  {
    roomType: "Kitchen",
    preferredDirections: ["South-East"],
    avoidDirections: ["North-East"],
    traditionalInsight:
      "The South-East is traditionally associated with the fire element.",
    modernInterpretation:
      "Separating cooking, preparation, and storage zones improves kitchen efficiency.",
    priority: "High",
    suggestions: [
      "Keep cooking area clean.",
      "Maintain proper ventilation.",
      "Use task lighting."
    ],
    educationalNotes:
      "Good ventilation and workflow are essential in modern kitchen design.",
    tags: ["kitchen", "cooking"]
  },

  {
    roomType: "Bathroom",
    preferredDirections: ["North-West"],
    avoidDirections: ["Center"],
    traditionalInsight:
      "Bathrooms are traditionally placed away from the center of the home.",
    modernInterpretation:
      "Proper drainage, ventilation, and privacy are key considerations.",
    priority: "Medium",
    suggestions: [
      "Ensure exhaust ventilation.",
      "Keep the space dry.",
      "Use anti-slip flooring."
    ],
    educationalNotes:
      "Modern bathroom design prioritizes hygiene and safety.",
    tags: ["bathroom"]
  },

  {
    roomType: "Study Room",
    preferredDirections: ["East", "North-East"],
    avoidDirections: [],
    traditionalInsight:
      "East-facing study areas are traditionally associated with focus and learning.",
    modernInterpretation:
      "Facing natural light can reduce eye strain and improve concentration.",
    priority: "Medium",
    suggestions: [
      "Use ergonomic furniture.",
      "Maximize natural lighting.",
      "Reduce distractions."
    ],
    educationalNotes:
      "A well-organized workspace supports productivity.",
    tags: ["study", "workspace"]
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await VastuKnowledge.deleteMany();

    await VastuKnowledge.insertMany(vastuData);

    console.log("✅ Vastu Knowledge Seeded Successfully");

    process.exit();

  } catch (error) {

    console.error(error);

    process.exit(1);

  }
};

seedDatabase();