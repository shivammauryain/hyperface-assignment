import { GoogleGenAI, Type } from "@google/genai";

import { env, hasConfiguredEnv } from "@/lib/config";
import { COPY } from "@/lib/constants";
import type { AIResult, TicketCategory } from "@/lib/types";

const modelName = "gemini-2.5-flash";

const fallbackResult: AIResult = {
  category: "OTHER",
  reply: COPY.fallbackReply,
  confidence: 0,
};

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    category: {
      type: Type.STRING,
      enum: ["PAYMENT", "LOGIN", "BUG", "OTHER"],
    },
    reply: {
      type: Type.STRING,
    },
    confidence: {
      type: Type.NUMBER,
    },
  },
  required: ["category", "reply", "confidence"],
} as const;

function buildPrompt(description: string, strict = false): string {
  return `You are a senior customer support AI assistant for a SaaS company serving customers in India.
Analyze the following user-submitted support issue carefully.

Your tasks:
1. Categorize the issue into EXACTLY one of: PAYMENT, LOGIN, BUG, OTHER
2. Write a professional, empathetic, and helpful support reply (2-4 sentences)
3. Rate your confidence in the category from 0.0 to 1.0

Rules:
- Reply must sound human-written, warm, and specific to the issue
- Do NOT use generic phrases like "I understand your frustration"
- Do NOT mention that you are an AI
- Return ONLY a valid JSON object, no markdown, no explanation
${strict ? '- The response must be parseable JSON with double-quoted keys and no trailing commas' : ""}

Required JSON format:
{
  "category": "PAYMENT" | "LOGIN" | "BUG" | "OTHER",
  "reply": "string",
  "confidence": number
}

User issue: "${description.replace(/"/g, '\\"')}"`;
}

function stripCodeFences(value: string): string {
  return value.replace(/^```(?:json)?\s*|\s*```$/gim, "").trim();
}

function extractJson(value: string): string {
  const stripped = stripCodeFences(value);
  const match = stripped.match(/\{[\s\S]*\}/);

  return match ? match[0] : stripped;
}

function isTicketCategory(value: unknown): value is Exclude<TicketCategory, "PROCESSING"> {
  return value === "PAYMENT" || value === "LOGIN" || value === "BUG" || value === "OTHER";
}

function isAIResult(value: unknown): value is AIResult {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    isTicketCategory(candidate.category) &&
    typeof candidate.reply === "string" &&
    candidate.reply.trim().length > 0 &&
    typeof candidate.confidence === "number" &&
    candidate.confidence >= 0 &&
    candidate.confidence <= 1
  );
}

async function generate(prompt: string): Promise<string> {
  if (!hasConfiguredEnv()) {
    return JSON.stringify(fallbackResult);
  }

  const client = new GoogleGenAI({ apiKey: env.geminiApiKey });
  const result = await client.models.generateContent({
    model: modelName,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema,
      temperature: 0.3,
    },
  });

  return result.text ?? "";
}

async function attempt(description: string, strict = false): Promise<AIResult> {
  const raw = await generate(buildPrompt(description, strict));
  const payload = JSON.parse(extractJson(raw)) as unknown;

  if (!isAIResult(payload)) {
    throw new Error("Invalid Gemini payload shape");
  }

  return payload;
}

export async function analyzeTicket(description: string): Promise<AIResult> {
  try {
    return await attempt(description);
  } catch (error) {
    console.error("Gemini parse failed on first attempt", error);

    try {
      return await attempt(description, true);
    } catch (retryError) {
      console.error("Gemini parse failed on retry", retryError);
      return fallbackResult;
    }
  }
}
