export const calculateHarmony = (analysis, room) => {
  // Use AI harmony score as primary overall score if available
  const overallScore = Math.min(
    Math.max(Number(analysis?.harmonyScore) || 80, 0),
    100
  );

  const strengths = [...(analysis?.strengths || [])];
  const improvements = [...(analysis?.improvements || [])];

  // Dynamic component score evaluation (max weights: naturalLight:20, ventilation:15, furniturePlacement:20, colorHarmony:15, accessibility:10, spaceBalance:10, vastuAlignment:10)

  // 1. Natural Light (max 20)
  let naturalLightScore = 14;
  if (analysis?.lighting?.natural === "Good") {
    naturalLightScore = 20;
    if (!strengths.includes("Good natural lighting")) {
      strengths.push("Good natural lighting");
    }
  } else if (analysis?.lighting?.natural === "Moderate") {
    naturalLightScore = 14;
  } else if (analysis?.lighting?.natural === "Poor") {
    naturalLightScore = 8;
    if (!improvements.includes("Increase natural light with lighter curtains or mirrors.")) {
      improvements.push("Increase natural light with lighter curtains or mirrors.");
    }
  } else if (room?.windows > 0) {
    naturalLightScore = 16;
  }

  // 2. Ventilation (max 15)
  let ventilationScore = 10;
  const windowsCount = room?.windows ?? 1;
  if (windowsCount >= 2) {
    ventilationScore = 15;
    if (!strengths.includes("Excellent cross-ventilation")) {
      strengths.push("Excellent cross-ventilation");
    }
  } else if (windowsCount === 1) {
    ventilationScore = 12;
  } else {
    ventilationScore = 7;
    if (!improvements.includes("Consider window placement or ventilation fans.")) {
      improvements.push("Consider window placement or ventilation fans.");
    }
  }

  // 3. Furniture Placement (max 20)
  let furnitureScore = 14;
  const furnitureCount = analysis?.furniture?.length || 0;
  if (furnitureCount >= 3) {
    furnitureScore = 20;
    if (!strengths.includes("Balanced furniture arrangement")) {
      strengths.push("Balanced furniture arrangement");
    }
  } else if (furnitureCount >= 1) {
    furnitureScore = 14;
  } else {
    furnitureScore = 9;
    if (!improvements.includes("Improve furniture layout for better spatial flow.")) {
      improvements.push("Improve furniture layout for better spatial flow.");
    }
  }

  // 4. Color Harmony (max 15)
  let colorScore = 10;
  const colorsCount = analysis?.colors?.length || 0;
  if (colorsCount >= 3) {
    colorScore = 15;
    if (!strengths.includes("Balanced color palette")) {
      strengths.push("Balanced color palette");
    }
  } else if (colorsCount >= 1) {
    colorScore = 11;
  } else {
    colorScore = 8;
    if (!improvements.includes("Use complementary color accents to improve visual balance.")) {
      improvements.push("Use complementary color accents to improve visual balance.");
    }
  }

  // 5. Vastu Alignment (max 10)
  let vastuScore = 8;
  const vastuRecs = analysis?.vastuRecommendations || [];
  if (vastuRecs.length > 0) {
    vastuScore = 9;
  }

  // 6. Accessibility & Space Balance (max 10 each)
  let accessibilityScore = 8;
  let spaceBalanceScore = 8;

  // Scale component breakdown so their sum equals overallScore
  const rawTotal =
    naturalLightScore +
    ventilationScore +
    furnitureScore +
    colorScore +
    vastuScore +
    accessibilityScore +
    spaceBalanceScore;

  const scaleFactor = rawTotal > 0 ? overallScore / rawTotal : 1;

  const scores = {
    naturalLight: Math.min(20, Math.round(naturalLightScore * scaleFactor)),
    ventilation: Math.min(15, Math.round(ventilationScore * scaleFactor)),
    furniturePlacement: Math.min(20, Math.round(furnitureScore * scaleFactor)),
    colorHarmony: Math.min(15, Math.round(colorScore * scaleFactor)),
    accessibility: Math.min(10, Math.round(accessibilityScore * scaleFactor)),
    spaceBalance: Math.min(10, Math.round(spaceBalanceScore * scaleFactor)),
    vastuAlignment: Math.min(10, Math.round(vastuScore * scaleFactor)),
  };

  return {
    overallScore,
    scores,
    strengths: Array.from(new Set(strengths)),
    improvements: Array.from(new Set(improvements)),
  };
};