import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { summarySchema, SummarySchema } from "../schema";

/**
 * AI Service: Summarize Meeting Transcript
 * 
 * Uses the Vercel AI SDK to orchestrate a multi-agent workflow 
 * that cleans, analyzes, and synthesizes a raw meeting transcript.
 * 
 * @param transcript - The raw text of the meeting conversation.
 * @returns A structured object matching the SummarySchema.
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
    // Log error for internal tracking (in production, use a logger like Winston or Axiom)
    console.error("AI Service Error [summarizeTranscript]:", error);
    const message = error?.message || "Failed to generate summary through AI agent collaboration.";
    throw new Error(message);
  }
}
