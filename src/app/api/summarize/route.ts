import { NextResponse } from "next/server";
import { summarizeTranscript } from "@/lib/ai/summarize";
import { YoutubeTranscript } from "youtube-transcript";

// Production Runtime Configuration
export const runtime = "nodejs";
export const maxDuration = 60; 

/**
 * Helper to extract Video ID from various YouTube URL formats
 */
function extractVideoId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

/**
 * OmniSummary API Endpoint
 * POST /api/summarize
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    let { transcript } = body;

    if (!transcript || typeof transcript !== "string") {
      return NextResponse.json(
        { error: "Invalid request: Missing input." },
        { status: 400 }
      );
    }

    // New: Check if input is a YouTube URL
    const isYoutubeUrl = transcript.includes("youtube.com") || transcript.includes("youtu.be");
    
    if (isYoutubeUrl) {
      const videoId = extractVideoId(transcript);
      if (!videoId) {
        return NextResponse.json({ error: "Invalid YouTube URL format." }, { status: 400 });
      }

      try {
        const transcriptData = await YoutubeTranscript.fetchTranscript(videoId);
        transcript = transcriptData.map(t => t.text).join(" ");
      } catch {
        return NextResponse.json({ error: "Could not fetch YouTube transcript. Ensure the video has captions enabled." }, { status: 400 });
      }
    }

    // Input Validation (Check length of final transcript)
    if (transcript.trim().length < 50) {
      return NextResponse.json(
        { error: "Content too short: Please provide more context for a meaningful summary." },
        { status: 400 }
      );
    }

    // Service Execution
    const sourceUrl = isYoutubeUrl ? body.transcript : undefined;
    const result = await summarizeTranscript(transcript, sourceUrl);

    return NextResponse.json({ ...result, fullTranscript: transcript });

  } catch (error: unknown) {
    console.error("API ROUTE ERROR [/api/summarize]:", error);

    const errorMessage = error instanceof Error ? error.message : "An internal error occurred during agent collaboration.";

    return NextResponse.json(
      { 
        error: errorMessage,
        message: (process.env.NODE_ENV === "development" && error instanceof Error) ? error.message : undefined 
      },
      { status: 500 }
    );
  }
}
