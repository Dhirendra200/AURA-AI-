import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY,
});

export const generateDescription = async (req, res) => {
  try {
    const { projectName, interiorStyle, budget, roomCount, roughIdea } = req.body;

    console.log("📥 Received AI description request with body:", req.body);

    const prompt = `
      You are an expert interior designer copywriter for AURA (AI Interior & Vastu Planner).
      Write a professional, engaging project description (2 to 3 sentences, STRICTLY under 480 characters total) for an interior design project based on the following details:
      - Project Name: ${projectName || "My Project"}
      - Interior Style: ${interiorStyle || "Modern"}
      - Budget: ₹${budget || "Not specified"}
      - Room Count: ${roomCount || "1"}
      - User's Rough Idea / Notes: "${roughIdea || "Create a beautiful, balanced space."}"

      IMPORTANT: If mentioning or referring to the budget, strictly use Indian Rupees (₹ or Rs.), never dollar signs ($). The entire response must be under 480 characters. Return only the description text — no quotes, no markdown, no extra formatting.
    `;

    const response = await ai.models.generateContent({
      model: process.env.GOOGLE_AI_MODEL || "gemini-3.1-flash-lite",
      contents: prompt,
    });

    let description = response.text
      ? response.text.trim()
      : "A beautifully planned interior space tailored for modern living.";

    if (description.length > 500) {
      description = description.slice(0, 497) + "...";
    }

    return res.status(200).json({ success: true, description });
  } catch (error) {
    console.error("❌ AI Description Generation Error Stack:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate description with AI.",
    });
  }
};

export const generateDesign = async (req, res) => {
  try {
    const { roomType, interiorStyle, prompt } = req.body;
    console.log("📥 Received AI Design Request with Image & Prompt:", { roomType, interiorStyle, prompt });

    // 1. Generate text-based design breakdown using Gemini
    const designPrompt = `
      You are an expert AI interior designer for AURA (AI Interior & Vastu Planner).
      Provide a concise, professional interior design breakdown for a ${roomType || "Living Room"} designed in a ${interiorStyle || "Modern"} style.
      User's Custom Vision / Notes: "${prompt || "Create a beautiful, balanced space."}"

      Provide recommendations covering:
      1. Color Palette & Lighting (incorporating any specific theme notes)
      2. Key Materials & Furniture Layout
      3. Vastu / Spatial Harmony Tip
    `;

    const aiResponse = await ai.models.generateContent({
      model: process.env.GOOGLE_AI_MODEL || "gemini-3.1-flash-lite",
      contents: designPrompt,
    });

    const designPlan = aiResponse.text ? aiResponse.text.trim() : "Custom design plan generated successfully.";

    // 2. Construct detailed prompt for image generation
    const imagePrompt = `A professional, photorealistic interior design render of a ${interiorStyle || "Modern"} ${roomType || "Kitchen"}, incorporating: ${prompt || "clean aesthetics"}. High quality architectural photography, interior lighting, detailed texture, 4k.`;

    let imageUrl = null;

    // Try Google Imagen first
    try {
      const imageResponse = await ai.models.generateImages({
        model: "imagen-3.0-generate-002", // Valid Google Imagen model name
        prompt: imagePrompt,
        config: {
          numberOfImages: 1,
          aspectRatio: "1:1",
        },
      });

      if (imageResponse?.generatedImages?.[0]?.image?.imageBytes) {
        const base64Data = imageResponse.generatedImages[0].image.imageBytes;
        imageUrl = `data:image/png;base64,${base64Data}`;
      }
    } catch (imgError) {
      console.warn("⚠️ Imagen API call failed:", imgError.message || imgError);
    }

    // 3. Dynamic Fallback: If Imagen fails, generate dynamic AI image matching user prompt (no hardcoded house!)
    if (!imageUrl) {
      const seed = Math.floor(Math.random() * 1000000);
      const encodedPrompt = encodeURIComponent(imagePrompt);
      // Pollinations AI endpoint generates a real AI image directly from prompt
      imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&nologo=true`;
    }

    return res.status(200).json({
      success: true,
      imageUrl,
      designPlan,
      message: `Successfully generated AI design for ${interiorStyle} ${roomType}`
    });
  } catch (error) {
    console.error("❌ AI Design Generation Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate AI design.",
    });
  }
};

export const generateVastuAnalysis = async (req, res) => {
  try {
    const { roomType = "Living Room", direction = "North-East", notes = "" } = req.body;
    console.log("📥 Received Fast-Track AI Vastu Request:", { roomType, direction, notes });

    // Precise Vastu Matrix Rules Engine for strict accuracy
    const getStrictVastuData = (room, dir) => {
      const d = dir.trim();
      const r = room.trim();

      let score = 75;
      let status = "Average";
      let element = "Space";
      let deity = "Brahma";
      let bestDir = "North-East";

      if (r === "Kitchen") {
        bestDir = "South-East";
        if (d.includes("South-East")) { score = 96; status = "Excellent"; element = "Fire (Agni)"; deity = "Agni Deva"; }
        else if (d.includes("North-West")) { score = 82; status = "Good"; element = "Air (Vayu)"; deity = "Vayu Deva"; }
        else if (d.includes("North-East")) { score = 32; status = "Avoid"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
        else if (d.includes("South-West")) { score = 38; status = "Avoid"; element = "Earth (Nairrutya)"; deity = "Nairrut"; }
        else if (d.includes("East")) { score = 85; status = "Good"; element = "Solar Energy"; deity = "Surya"; }
        else { score = 65; status = "Average"; element = "Mixed"; deity = "Local"; }
      } else if (r === "Master Bedroom" || r === "Bedroom") {
        bestDir = "South-West";
        if (d.includes("South-West")) { score = 97; status = "Excellent"; element = "Earth (Nairrutya)"; deity = "Nairrut"; }
        else if (d.includes("South")) { score = 86; status = "Good"; element = "Yama"; deity = "Lord Yama"; }
        else if (d.includes("West")) { score = 84; status = "Good"; element = "Water/Varun"; deity = "Lord Varun"; }
        else if (d.includes("North-East")) { score = 42; status = "Avoid"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
        else if (d.includes("South-East")) { score = 48; status = "Avoid"; element = "Fire (Agni)"; deity = "Agni Deva"; }
        else { score = 70; status = "Average"; element = "Air"; deity = "Vayu"; }
      } else if (r === "Living Room" || r === "Dining Room") {
        bestDir = "North-East";
        if (d.includes("North-East")) { score = 95; status = "Excellent"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
        else if (d.includes("North")) { score = 92; status = "Excellent"; element = "Wealth (Kuber)"; deity = "Lord Kuber"; }
        else if (d.includes("East")) { score = 88; status = "Excellent"; element = "Solar Energy"; deity = "Surya"; }
        else if (d.includes("North-West")) { score = 80; status = "Good"; element = "Air (Vayu)"; deity = "Vayu Deva"; }
        else { score = 68; status = "Average"; element = "Earth"; deity = "Nairrut"; }
      } else if (r === "Bathroom") {
        bestDir = "North-West";
        if (d.includes("North-West")) { score = 94; status = "Excellent"; element = "Air (Vayu)"; deity = "Vayu Deva"; }
        else if (d.includes("South-East")) { score = 72; status = "Average"; element = "Fire"; deity = "Agni"; }
        else if (d.includes("North-East")) { score = 25; status = "Avoid"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
        else { score = 60; status = "Average"; element = "Earth"; deity = "Nairrut"; }
      } else {
        // Office / Study Room
        bestDir = "North-East";
        if (d.includes("North-East")) { score = 95; status = "Excellent"; element = "Water/Knowledge"; deity = "Saraswati"; }
        else if (d.includes("North")) { score = 91; status = "Excellent"; element = "Wealth"; deity = "Kuber"; }
        else if (d.includes("West")) { score = 83; status = "Good"; element = "Focus"; deity = "Varun"; }
        else { score = 65; status = "Average"; element = "Mixed"; deity = "Local"; }
      }

      return { score, status, element, deity, bestDir };
    };

    const evaluated = getStrictVastuData(roomType, direction);

    const prompt = `
      You are an expert Vastu Shastra consultant for AURA (AI Interior & Vastu Planner).
      Analyze placing a "${roomType}" in the "${direction}" direction.
      Current evaluation score: ${evaluated.score}/100 (${evaluated.status}). Best direction for ${roomType} is ${evaluated.bestDir}.
      User Notes: "${notes}"

      Respond STRICTLY in JSON format with these exact keys:
      {
        "overallScore": ${evaluated.score},
        "facingStatus": "${evaluated.status}",
        "bestDirection": "${evaluated.bestDir}",
        "directionOverview": "Detailed 2-sentence Vastu overview specifically explaining placing ${roomType} facing ${direction} (${evaluated.element} element).",
        "vastuInsights": [
          { "room": "${roomType}", "text": "Specific insight for placing ${roomType} in ${direction}.", "direction": "${direction}", "icon": "🏠" },
          { "room": "Element Balance", "text": "Color palette and element remedies for ${direction} zone.", "direction": "${direction}", "icon": "⚡" },
          { "room": "Furniture Orientation", "text": "Best placement for key furniture inside ${roomType} facing ${direction}.", "direction": "${direction}", "icon": "🪑" }
        ],
        "recommendations": [
          "Specific Vastu recommendation 1 for ${roomType} in ${direction}.",
          "Specific Vastu recommendation 2 for ${roomType} in ${direction}.",
          "Specific Vastu recommendation 3 for ${roomType} in ${direction}."
        ],
        "dos": [
          "Do 1 strictly for ${roomType} facing ${direction}.",
          "Do 2 strictly for ${roomType} facing ${direction}.",
          "Do 3 strictly for ${roomType} facing ${direction}."
        ],
        "donts": [
          "Don't 1 strictly for ${roomType} facing ${direction}.",
          "Don't 2 strictly for ${roomType} facing ${direction}.",
          "Don't 3 strictly for ${roomType} facing ${direction}."
        ]
      }
    `;

    let data = null;
    try {
      const response = await ai.models.generateContent({
        model: process.env.GOOGLE_AI_MODEL || "gemini-3.1-flash-lite",
        contents: prompt,
      });

      const text = response.text ? response.text.trim() : "";
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        data = JSON.parse(jsonMatch[0]);
      }
    } catch (aiErr) {
      console.warn("⚠️ Gemini Vastu generation failed, using strict evaluation fallback:", aiErr.message);
    }

    if (!data) {
      data = {
        overallScore: evaluated.score,
        facingStatus: evaluated.status,
        bestDirection: evaluated.bestDir,
        directionOverview: `Placing your ${roomType} facing ${direction} aligns it with the ${evaluated.element} zone governed by ${evaluated.deity}. This configuration receives a Vastu rating of ${evaluated.status} (${evaluated.score}% harmony score).`,
        vastuInsights: [
          {
            room: roomType,
            text: evaluated.status === "Avoid"
              ? `Placing ${roomType} in ${direction} causes an elemental conflict (${evaluated.element}). Consider applying Vastu remedies like copper pyramids or green marble under appliances.`
              : `${roomType} in ${direction} is rated ${evaluated.status}, promoting healthy energy circulation and natural harmony.`,
            direction: direction,
            icon: "🏠",
          },
          {
            room: "Element Harmony",
            text: `The ${direction} zone responds best to light pastel wall tones, natural textures, and clutter-free arrangements.`,
            direction: direction,
            icon: "⚡",
          },
          {
            room: "Spatial Orientation",
            text: `Ensure key items in your ${roomType} are arranged so users face East or North while working, cooking, or relaxing.`,
            direction: direction,
            icon: "🪑",
          },
        ],
        recommendations: [
          `Position main seating or beds in ${roomType} so individuals face North or East.`,
          `Apply light pastel wall shades (cream, off-white, light green) in the ${direction} zone.`,
          `Ensure doors and windows in ${direction} open inward smoothly without noise.`,
        ],
        dos: [
          `Keep the ${direction} zone clean, well-lit, and uncluttered.`,
          `Incorporate natural indoor plants in the East or North corners of ${roomType}.`,
          `Allow morning light and fresh breeze to enter through ${direction} openings.`,
        ],
        donts: [
          `Avoid heavy clutter, trash bins, or dark shoe racks in the ${direction} corner.`,
          `Do not place mirrors directly facing the main entrance or bed in ${roomType}.`,
          `Avoid painting ${direction} walls in dark black or harsh intense red.`,
        ],
      };
    }

    return res.status(200).json({
      success: true,
      vastu: data,
      message: `Strict Vastu evaluation completed for ${roomType} facing ${direction}`,
    });
  } catch (error) {
    console.error("❌ AI Vastu Analysis Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate AI Vastu analysis.",
    });
  }
};