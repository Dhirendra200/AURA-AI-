import { WEIGHTS } from "./scoringRules.js";

export const calculateHarmony = (analysis) => {

  const scores = {
    naturalLight: 0,
    ventilation: 0,
    furniturePlacement: 0,
    colorHarmony: 0,
    accessibility: 0,
    spaceBalance: 0,
    vastuAlignment: 0,
  };

  const strengths = [];
  const improvements = [];

  // Natural Light
  if (analysis.lighting?.natural === "Good") {
    scores.naturalLight = WEIGHTS.naturalLight;
    strengths.push("Good natural lighting");
  } else {
    improvements.push("Increase natural light with lighter curtains or larger windows.");
  }

  // Furniture
  if (analysis.furniture.length >= 3) {
    scores.furniturePlacement = WEIGHTS.furniturePlacement;
    strengths.push("Balanced furniture arrangement");
  } else {
    improvements.push("Improve furniture layout for better functionality.");
  }

  // Colors
  if (analysis.colors.length >= 3) {
    scores.colorHarmony = WEIGHTS.colorHarmony;
    strengths.push("Balanced color palette");
  } else {
    improvements.push("Use complementary colors to improve harmony.");
  }

  // Static scores for now
  scores.ventilation = 12;
  scores.accessibility = 8;
  scores.spaceBalance = 8;
  scores.vastuAlignment = 8;

  const overallScore = Object.values(scores).reduce(
    (total, value) => total + value,
    0
  );

  return {
    overallScore,
    scores,
    strengths,
    improvements,
  };
};