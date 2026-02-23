import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
});

async function listModels() {
  try {
    console.log("Fetching available Gemini models...\n");

    // Await the list first to ensure we have the AsyncIterable Pager
    const models = await ai.models.list();

    for await (const model of models) {
      console.log(`- ${model.name} (${model.displayName || "No display name"})`);
    }

    console.log("\nDone.");

  } catch (error) {
    console.error("Error listing models:", error.message);
  }
}

listModels();