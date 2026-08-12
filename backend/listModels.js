import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_AI_API_KEY,
});

async function main() {
  const keySnippet = process.env.GOOGLE_AI_API_KEY
    ? `${process.env.GOOGLE_AI_API_KEY.slice(0, 8)}...`
    : "NOT SET";

  console.log("\n========================================");
  console.log("  AURA — Gemini API Diagnostics");
  console.log("========================================");
  console.log(`🔑 API Key   : ${keySnippet}`);
  console.log(`🤖 .env Model: ${process.env.GOOGLE_AI_MODEL || "NOT SET"}`);
  console.log("========================================\n");

  // ── Step 1: List available models ──
  console.log("📋 Step 1: Listing available Gemini models...\n");
  try {
    const pager = await ai.models.list();
    const geminiModels = [];

    for await (const model of pager) {
      if (model.name.includes("gemini")) {
        geminiModels.push(model.name);
        console.log(`  ✅  ${model.name}`);
      }
    }

    if (geminiModels.length === 0) {
      console.log("  ⚠️  No gemini models found — key may be invalid.");
    }
  } catch (err) {
    console.error("  ❌ Failed to list models:", err.message);
  }

  // ── Step 2: Test generate with the model in .env ──
  const modelToTest = process.env.GOOGLE_AI_MODEL || "gemini-2.5-flash";
  console.log(`\n🧪 Step 2: Test generation with model "${modelToTest}"...\n`);
  try {
    const response = await ai.models.generateContent({
      model: modelToTest,
      contents: "Reply with exactly: AURA AI is working!",
    });

    console.log(`  ✅ SUCCESS — Model response:`);
    console.log(`     "${response.text?.trim()}"`);
    console.log(`\n👉 Your .env is correctly configured. You're good to go!\n`);
  } catch (err) {
    console.error(`  ❌ FAILED with model "${modelToTest}":`, err.message);
    console.log("\n💡 Try changing GOOGLE_AI_MODEL in backend/.env to one of the ✅ models listed above.\n");
  }
}

main();