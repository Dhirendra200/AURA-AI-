import ai from "./geminiClient.js";

export const generateIdealRoomImage = async (promptText, reportData = {}) => {
  try {
    console.log("🎨 Generating AI Improvised Room Visual incorporating analysis suggestions...");

    const roomType = reportData.room?.roomType || reportData.analysis?.roomType || "Kitchen";
    const interiorStyle = reportData.project?.interiorStyle || reportData.analysis?.interiorStyle || "Modern";
    const userVision = reportData.project?.description || reportData.summary || "";
    
    // Extract actual AI improvements & suggestions from analysis
    const rawImprovements = reportData.analysis?.improvements || reportData.improvements || [];
    const improvementsText = Array.isArray(rawImprovements) && rawImprovements.length > 0
      ? rawImprovements.join(", ")
      : "";

    // Extract colors
    const colorsText = reportData.analysis?.colors && reportData.analysis.colors.length > 0
      ? reportData.analysis.colors.join(" and ")
      : "earthy warm tones";

    const direction = reportData.room?.direction || "North-East";

    // Construct a focused, highly descriptive prompt explicitly including AI improvements & user vision!
    let focalDetails = "";
    if (userVision) focalDetails += `${userVision}. `;
    if (improvementsText) focalDetails += `Key interior improvements: ${improvementsText}. `;

    const cleanPrompt = `Photorealistic architectural 8k photo of an improvised ${interiorStyle} ${roomType} facing ${direction}, ${focalDetails}Color palette: ${colorsText}, warm ambient lighting, balanced layout, high-end interior design magazine quality`;

    console.log("📝 Generating Image with Enhanced Suggestions Prompt:\n", cleanPrompt);

    // Dynamic seed based on room ID so each room gets its unique customized render
    const roomIdStr = reportData.room?._id ? reportData.room._id.toString() : (reportData.room || "123");
    const seed = parseInt(roomIdStr.slice(-6), 16) % 10000 || Math.floor(Math.random() * 9000) + 1000;

    // Generate via AI image generator
    const encodedPrompt = encodeURIComponent(cleanPrompt.slice(0, 450));
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&seed=${seed}&nologo=true`;

    const imgResponse = await fetch(imageUrl, { signal: AbortSignal.timeout(15000) });
    if (imgResponse.ok) {
      const arrayBuffer = await imgResponse.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      if (buffer && buffer.byteLength > 5000) {
        console.log(`✅ AI Improvised Room Image Generated Successfully! (${Math.round(buffer.byteLength / 1024)} KB)`);
        return {
          buffer,
          url: imageUrl,
        };
      }
    }
  } catch (error) {
    console.error("⚠️ AI Image generation error:", error.message);
  }

  // Fallback to Gemini / Imagen API if configured
  if (promptText) {
    try {
      const response = await ai.models.generateImages({
        model: "imagen-3.0-generate-002",
        prompt: promptText,
        config: { numberOfImages: 1, outputMimeType: "image/jpeg", aspectRatio: "4:3" },
      });
      const base64Bytes = response?.generatedImages?.[0]?.image?.imageBytes;
      if (base64Bytes) {
        const buffer = Buffer.from(base64Bytes, "base64");
        return { buffer, url: null };
      }
    } catch (e) {}
  }

  return null;
};
