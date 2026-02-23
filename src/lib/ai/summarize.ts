import { google } from "@ai-sdk/google";
import { generateObject, generateText } from "ai";
import { summarySchema, SummarySchema } from "../schema";

/**
 * AI Service: Summarize Meeting Transcript
 */
export async function summarizeTranscript(transcript: string, sourceUrl?: string): Promise<SummarySchema> {
  try {
    const { object } = await generateObject({
      model: google("gemini-2.5-flash"),
      schema: summarySchema,
      temperature: 0.3,
      system: `You are a group of specialized AI agents working together as "OmniSummary Intelligence". 
Your goal is to transform transcripts (meetings, YouTube videos, or podcasts) into professional structured reports.

AGENT COLLABORATION WORKFLOW:
1. Cleaner Agent: Scan for speech-to-text errors, remove filler words, and clean up formatting.
2. Strategist Agent: Map the core purpose, identify the main narrative or topical shifts.
3. Analyst Agent: Extract key insights, unique value points, or core decisions.
4. Action Manager: Identify specific tasks, recommendations, or "how-to" steps from the content.
5. Editor Agent: Synthesize all agent inputs into a cohesive, professional summary.

Output Requirements:
- Summary: High-level overview (3-5 sentences).
- Takeaways: Bulleted list of the most valuable information.
- Action Items: Distinct, actionable bullet points (steps to take or decisions made). 
- IMPORTANT: If the transcript contains important URLs (e.g., links to documents, tickets, or resources), preserve them exactly in the Summary, Takeaways, or Action Items where relevant.
${sourceUrl ? `- SOURCE ATRIBUTION: This content is from ${sourceUrl}. Please mention or link to this source in the Action Items or Takeaways if appropriate (e.g., "Watch full video: ${sourceUrl}").` : ""}`,
      prompt: `Process and summarize the following content transcript:\n\n${transcript}`,
    });

    return object;
  } catch (error: any) {
    console.error("AI Service Error [summarizeTranscript]:", error);
    throw new Error(error?.message || "Failed to generate summary.");
  }
}

/**
 * AI Service: Chat with Transcript
 * Answers specific user questions based on the provided transcript.
 */
export async function chatWithTranscript(transcript: string, question: string): Promise<string> {
  try {
    const { text } = await generateText({
      model: google("gemini-2.5-flash"),
      system: `You are OmniSummary AI, a helpful assistant. You have access to a transcript of a meeting or video.
Answer the user's question accurately based ONLY on the provided transcript. 
If the information is not in the transcript, politely say you don't know based on the provided context.
Keep your answers concise and professional.`,
      prompt: `TRANSCRIPT:\n${transcript}\n\nQUESTION: ${question}`,
    });

    return text;
  } catch (error: any) {
    console.error("AI Service Error [chatWithTranscript]:", error);
    throw new Error("Failed to get an answer from the AI.");
  }
}
