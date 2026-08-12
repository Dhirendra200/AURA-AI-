export const buildRoomAnalysisPrompt = ({ room, project } = {}) => {
  const roomName = room?.roomName || "Room";
  const roomType = room?.roomType || "Living Room";
  const direction = room?.direction || "North";
  const dimensions = room?.dimensions
    ? `${room.dimensions.length}ft (L) x ${room.dimensions.width}ft (W) x ${room.dimensions.height}ft (H)`
    : "Not specified";
  const windows = room?.windows ?? 0;
  const doors = room?.doors ?? 1;

  const projectName = project?.projectName || "Interior Project";
  const interiorStyle = project?.interiorStyle || "Modern";
  const budget = project?.budget ? `₹${project.budget}` : "Not specified";
  const description = project?.description?.trim() || "No specific notes provided.";

  return `
You are AURA AI, an elite Interior Designer and Vastu Shastra Consultant.

Analyze the uploaded room image TOGETHER WITH the user's specific room details and project vision below.

=== ROOM DETAILS & ENVIRONMENT ===
- Room Name: ${roomName}
- Room Type: ${roomType}
- Vastu Facing Direction: ${direction}
- Room Dimensions: ${dimensions}
- Windows: ${windows}, Doors: ${doors}

=== PROJECT & DESIGN SPECIFICATIONS ===
- Project Name: ${projectName}
- Desired Interior Style: ${interiorStyle}
- Total Budget: ${budget}
- User's Design Description / Vision / Notes: "${description}"

=== INSTRUCTIONS ===
1. VISUAL ANALYSIS: Examine the image for room structure, layout, visible colors, furniture items, and natural/artificial lighting.
2. CONTEXTUAL REASONING: Compare what is visible in the photo against the user's requested style ("${interiorStyle}") and description ("${description}"). Highlight how the room currently aligns or deviates from this vision.
3. VASTU ANALYSIS: Evaluate this ${roomType} specifically facing ${direction}. Provide 2-3 specific Vastu recommendations tailored to a ${direction}-facing ${roomType}. Include both traditional Vastu rules and modern design perspective for each recommendation.
4. HARMONY SCORE: Provide a realistic harmony score (0-100) taking into account spatial organization, natural/artificial light, color palette, Vastu compliance for ${direction} facing, and alignment with the user's design description.
5. IDEAL ROOM IMAGE PROMPT: Synthesize all visual analysis, Vastu principles for ${direction} direction, and the user's design vision ("${description}") into a single, detailed 8K text prompt suitable for AI image generation (Imagen / Nano Banana).

Return ONLY valid JSON with EXACTLY this schema (do NOT include markdown formatting or extra text outside JSON):

{
  "roomType": "${roomType}",
  "interiorStyle": "${interiorStyle}",
  "colors": ["color1", "color2", "color3"],
  "furniture": ["item1", "item2", "item3"],
  "lighting": {
    "natural": "Good",
    "artificial": "Good"
  },
  "strengths": ["strength 1", "strength 2"],
  "improvements": ["improvement 1", "improvement 2"],
  "vastuRecommendations": [
    {
      "recommendation": "Recommendation title",
      "traditionalPerspective": "Vastu Shastra guidance for ${direction} direction",
      "modernPerspective": "Practical interior design explanation"
    }
  ],
  "harmonyScore": 85,
  "aiSummary": "A detailed 2-3 sentence summary evaluating the room photo in context with the requested ${interiorStyle} style, ${direction} direction, and user description.",
  "idealRoomImagePrompt": "An ultra-realistic architectural 8K interior photograph of an ideal ${interiorStyle} ${roomType} facing ${direction}, featuring optimized space layout, warm natural lighting, Vastu-aligned positioning, and refined decor elements matching '${description}'."
}

Rules:
- harmonyScore must be a number between 0 and 100.
- Mention only visible furniture and colors in photo.
- Ensure vastuRecommendations strictly consider the room's Vastu facing direction: ${direction}.
- Ensure aiSummary directly references the user's description/vision ("${description}") and room specifications.
- Ensure idealRoomImagePrompt combines all visual improvements, Vastu alignment, and user description into a vivid image generation prompt.
`;
};