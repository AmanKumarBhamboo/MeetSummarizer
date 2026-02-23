import { NextResponse } from "next/server";
import { chatWithTranscript } from "@/lib/ai/summarize";

export async function POST(req: Request) {
  try {
    const { transcript, question } = await req.json();

    if (!transcript || !question) {
      return NextResponse.json({ error: "Missing transcript or question" }, { status: 400 });
    }

    const answer = await chatWithTranscript(transcript, question);
    return NextResponse.json({ answer });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
