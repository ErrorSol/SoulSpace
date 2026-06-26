import { getOpenAI, AI_MODEL } from "./openai";
import {
  buildSystemPrompt,
  RISK_DETECTION_PROMPT,
  MOOD_ANALYSIS_PROMPT,
  MEMORY_EXTRACTION_PROMPT,
  type PromptContext,
} from "./prompts";
import { CRISIS_RESOURCES } from "@/lib/constants";

export interface AIResponse {
  content: string;
  emotion_detected: string | null;
  risk_level: "none" | "low" | "medium" | "high";
  crisis_resources?: typeof CRISIS_RESOURCES;
}

export async function generateCompanionResponse(
  userMessage: string,
  context: PromptContext
): Promise<AIResponse> {
  const [riskResult, chatResult] = await Promise.all([
    detectRisk(userMessage),
    getOpenAI().chat.completions.create({
      model: AI_MODEL,
      messages: [
        { role: "system", content: buildSystemPrompt(context) },
        ...(context.conversationHistory?.slice(-10).map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })) ?? []),
        { role: "user", content: userMessage },
      ],
      temperature: 0.8,
      max_tokens: 800,
    }),
  ]);

  let content =
    chatResult.choices[0]?.message?.content ??
    "I'm here with you. Could you tell me more about what's on your mind?";

  if (riskResult.risk_level === "high" || riskResult.risk_level === "medium") {
    content = appendCrisisResources(content);
  }

  return {
    content,
    emotion_detected: riskResult.emotions[0] ?? null,
    risk_level: riskResult.risk_level,
    crisis_resources:
      riskResult.needs_crisis_resources ? CRISIS_RESOURCES : undefined,
  };
}

export async function detectRisk(message: string): Promise<{
  risk_level: "none" | "low" | "medium" | "high";
  emotions: string[];
  needs_crisis_resources: boolean;
}> {
  try {
    const result = await getOpenAI().chat.completions.create({
      model: AI_MODEL,
      messages: [
        { role: "system", content: RISK_DETECTION_PROMPT },
        { role: "user", content: message },
      ],
      temperature: 0.1,
      max_tokens: 200,
      response_format: { type: "json_object" },
    });

    const parsed = JSON.parse(
      result.choices[0]?.message?.content ?? '{"risk_level":"none","emotions":[],"needs_crisis_resources":false}'
    );
    return {
      risk_level: parsed.risk_level ?? "none",
      emotions: parsed.emotions ?? [],
      needs_crisis_resources: parsed.needs_crisis_resources ?? false,
    };
  } catch {
    return { risk_level: "none", emotions: [], needs_crisis_resources: false };
  }
}

export async function analyzeMoodEntry(content: string): Promise<{
  mood_score: number;
  emotions: string[];
  summary: string;
  insights: string;
  gratitude_detected: boolean;
}> {
  try {
    const result = await getOpenAI().chat.completions.create({
      model: AI_MODEL,
      messages: [
        { role: "system", content: MOOD_ANALYSIS_PROMPT },
        { role: "user", content },
      ],
      temperature: 0.3,
      max_tokens: 300,
      response_format: { type: "json_object" },
    });

    return JSON.parse(
      result.choices[0]?.message?.content ??
        '{"mood_score":5,"emotions":[],"summary":"","insights":"","gratitude_detected":false}'
    );
  } catch {
    return {
      mood_score: 5,
      emotions: [],
      summary: "",
      insights: "",
      gratitude_detected: false,
    };
  }
}

export async function extractMemories(
  conversation: string
): Promise<Array<{ type: string; content: string; importance: number }>> {
  try {
    const result = await getOpenAI().chat.completions.create({
      model: AI_MODEL,
      messages: [
        { role: "system", content: MEMORY_EXTRACTION_PROMPT },
        { role: "user", content: conversation },
      ],
      temperature: 0.2,
      max_tokens: 400,
      response_format: { type: "json_object" },
    });

    const parsed = JSON.parse(
      result.choices[0]?.message?.content ?? '{"memories":[]}'
    );
    return parsed.memories ?? [];
  } catch {
    return [];
  }
}

export async function generateFutureSelfPersona(
  goal: string,
  userName: string
): Promise<string> {
  const result = await getOpenAI().chat.completions.create({
    model: AI_MODEL,
    messages: [
      {
        role: "system",
        content: `Create a brief persona description for "${userName}'s future self" who has achieved: ${goal}. 
        Write in second person ("You are..."). 2-3 sentences. Warm and inspiring.`,
      },
    ],
    temperature: 0.9,
    max_tokens: 150,
  });

  return (
    result.choices[0]?.message?.content ??
    `You are the future ${userName} who overcame ${goal}. You're here to guide your past self with wisdom and compassion.`
  );
}

function appendCrisisResources(content: string): string {
  const resources = CRISIS_RESOURCES.map(
    (r) => `• **${r.name}**: ${"phone" in r ? r.phone : r.url} — ${r.description}`
  ).join("\n");

  return `${content}\n\n---\n\n💜 I want you to know that you're not alone, and there are people who want to help right now:\n\n${resources}\n\n*SoulSpace is an AI companion, not a crisis service. Please reach out to a professional or trusted person if you're in distress.*`;
}
