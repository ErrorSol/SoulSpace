import { NextRequest, NextResponse } from "next/server";
import { generateCompanionResponse } from "@/lib/ai/engine";
import { getDemoAIResponse } from "@/lib/ai/demo-responses";
import type { ConversationMode } from "@/lib/ai/prompts";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      message,
      mode = "companion",
      history = [],
      futureSelfGoal,
      displayName = "Friend",
      goals = [],
      memories = [],
      recentMood,
    } = body as {
      message: string;
      mode?: ConversationMode;
      history?: Array<{ role: string; content: string }>;
      futureSelfGoal?: string;
      displayName?: string;
      goals?: string[];
      memories?: string[];
      recentMood?: number;
    };

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json({
        content: getDemoAIResponse(message),
        emotion_detected: null,
        risk_level: "none" as const,
      });
    }

    const hour = new Date().getHours();
    const effectiveMode: ConversationMode =
      mode === "companion" && (hour >= 23 || hour < 5) ? "midnight" : mode;

    const response = await generateCompanionResponse(message, {
      displayName,
      mode: effectiveMode,
      recentMood,
      goals,
      memories,
      futureSelfGoal,
      conversationHistory: history,
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error("AI chat error:", error);
    return NextResponse.json({
      content: getDemoAIResponse(""),
      emotion_detected: null,
      risk_level: "none" as const,
    });
  }
}
