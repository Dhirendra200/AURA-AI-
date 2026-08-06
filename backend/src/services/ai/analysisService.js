import { createPartFromBase64 } from "@google/genai";

import ai from "./geminiClient.js";
import { buildRoomAnalysisPrompt } from "./promptBuilder.js";
import { downloadImage } from "./imageService.js";
import { parseAIResponse } from "./responseParser.js";

export const analyzeRoom = async (imageUrl) => {
  try {
    // Download image from Cloudinary
    const image = await downloadImage(imageUrl);

    // Build AI prompt
    const prompt = buildRoomAnalysisPrompt();

    // Send request to Gemini
    const response = await ai.models.generateContent({
      model: process.env.GOOGLE_AI_MODEL,

      contents: [
        {
          role: "user",
          parts: [
            {
              text: prompt,
            },

            createPartFromBase64(
              image.data,
              image.mimeType
            ),
          ],
        },
      ],
    });

    const text =
      response.text ||
      response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "";

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    return parseAIResponse(text);

  } catch (error) {

    console.error("Gemini Error");
    console.error(error);

    throw error;

  }
};