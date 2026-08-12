import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_AI_API_KEY,
});

async function test() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: "Reply with only: Hello AURA",
    });

    console.log("SUCCESS:");
    console.log(response.text);
  } catch (error) {
    console.error("ERROR:");
    console.error(error);
  }
}

test();