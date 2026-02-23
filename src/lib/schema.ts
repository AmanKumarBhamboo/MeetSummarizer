import { z } from "zod";

/**
 * Zod schema for the summarized meeting output.
 * Ensures the AI response follows a rigid structure for production reliability.
 */
export const summarySchema = z.object({
  summary: z.string().describe("A concise executive summary of the meeting highlights."),
  takeaways: z.array(z.string()).describe("A list of the most important points discussed."),
  actionItems: z.array(z.string()).describe("Specific tasks or next steps extracted from the conversation."),
});

// Type inference for use in the AI service and API routes
export type SummarySchema = z.infer<typeof summarySchema>;
