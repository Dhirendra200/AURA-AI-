import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_AI_API_KEY,
});

async function main() {
  try {
    const models = await ai.models.list();

    console.log("Available Models:\n");

    for await (const model of models) {
      console.log(model.name);
    }
  } catch (error) {
    console.error(error);
  }
}

main();