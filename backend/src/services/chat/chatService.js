import ai from "../ai/geminiClient.js";

import { buildChatContext } from "./chatContextBuilder.js";
import { buildChatPrompt } from "./promptBuilder.js";
import { formatChatResponse } from "./responseFormatter.js";

export const askAura = async (roomId, userMessage) => {
  try {
    // Build complete room context
    const context = await buildChatContext(roomId);

    // Build AI prompt
    const prompt = buildChatPrompt(context, userMessage);

    // Call Gemini
    const response = await ai.models.generateContent({
      model: process.env.GOOGLE_AI_MODEL,

      contents: [
        {
          role: "user",

          parts: [
            {
              text: prompt,
            },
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

    return formatChatResponse(text);

  } catch (error) {

    console.error("Chat Service Error");
    console.error(error);

    throw error;

  }
};