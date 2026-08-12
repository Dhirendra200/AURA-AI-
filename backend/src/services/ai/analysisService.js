import { createPartFromBase64 } from "@google/genai";

import ai from "./geminiClient.js";
import { buildRoomAnalysisPrompt } from "./promptBuilder.js";
import { downloadImage } from "./imageService.js";
import { parseAIResponse } from "./responseParser.js";

export const analyzeRoom = async (imageUrl, context = {}) => {
  try {
    console.log("\n========================================");
    console.log("🤖 Starting Gemini Room Analysis");
    console.log("========================================");

    // =====================================
    // Download Image
    // =====================================

    console.time("📥 Image Download");

    console.log("Downloading image from Cloudinary...");
    const image = await downloadImage(imageUrl);

    console.timeEnd("📥 Image Download");

    console.log("✅ Image Downloaded");
    console.log(`MIME Type : ${image.mimeType}`);
    console.log(`Base64 Size : ${Math.round(image.data.length / 1024)} KB`);

    // =====================================
    // Build Prompt
    // =====================================

    console.time("📝 Prompt Generation");

    console.log("Building AI prompt with room & project context...");
    const prompt = buildRoomAnalysisPrompt(context);

    console.timeEnd("📝 Prompt Generation");

    console.log(
      `Prompt Length : ${prompt.length} characters`
    );

    // =====================================
    // Gemini Request
    // =====================================

    console.log("----------------------------------------");
    console.log("🚀 Sending Request To Gemini...");
    console.log("----------------------------------------");

    console.time("🧠 Gemini Processing");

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

    console.timeEnd("🧠 Gemini Processing");

    console.log("✅ Gemini Response Received");

    // =====================================
    // Extract Response
    // =====================================

    console.time("📄 Extract Response");

    const text =
      response.text ||
      response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "";

    console.timeEnd("📄 Extract Response");

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    console.log(
      `Response Length : ${text.length} characters`
    );

    // =====================================
    // Parse JSON
    // =====================================

    console.time("📦 JSON Parsing");

    const parsedResponse = parseAIResponse(text);

    console.timeEnd("📦 JSON Parsing");

    console.log("✅ JSON Parsed Successfully");

    console.log("========================================");
    console.log("🎉 AI Analysis Finished");
    console.log("========================================\n");

    return parsedResponse;

  } catch (error) {

    console.log("========================================");
    console.error("❌ Gemini Analysis Failed");
    console.log("========================================");

    console.error("Message :", error.message);

    if (error.stack) {
      console.error(error.stack);
    }

    throw error;
  }
};