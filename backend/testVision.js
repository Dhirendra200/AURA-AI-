import "dotenv/config";
import { GoogleGenAI, createPartFromBase64 } from "@google/genai";
import fs from "fs";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_AI_API_KEY,
});

// Replace with an image path on your computer
const imageBuffer = fs.readFileSync("./sample-room.jpg");

const imageBase64 = imageBuffer.toString("base64");

async function main() {
  try {
    const response = await ai.models.generateContent({
      model: process.env.GOOGLE_AI_MODEL,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: "Describe this room briefly.",
            },
            createPartFromBase64(imageBase64, "image/jpeg"),
          ],
        },
      ],
    });

    console.log(response.text);
  } catch (err) {
    console.error(err);
  }
}

main();