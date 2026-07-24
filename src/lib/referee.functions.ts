import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const TurnSchema = z.object({
  side: z.enum(["pro", "con"]),
  text: z.string().min(1).max(2000),
});

const JudgeInput = z.object({
  topic: z.string().min(4).max(300),
  transcript: z.array(TurnSchema).min(1).max(20),
});

export type RefereeVerdict = {
  proScore: number;
  conScore: number;
  logic: { pro: number; con: number };
  evidence: { pro: number; con: number };
  fallacies: { pro: string[]; con: string[] };
  winner: "pro" | "con" | "draw";
  commentary: string;
};

const SYSTEM = `You are Veritas, an impartial live 1v1 debate referee.
Score each side from 0-100 on Logic and Evidence, list any fallacies you spot, and pick a winner.
Return STRICT JSON only, no markdown fences, matching:
{
  "logic": { "pro": number, "con": number },
  "evidence": { "pro": number, "con": number },
  "fallacies": { "pro": string[], "con": string[] },
  "winner": "pro" | "con" | "draw",
  "commentary": string
}
Commentary must be one tight paragraph (max 3 sentences).`;

export const judgeDebate = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => JudgeInput.parse(input))
  .handler(async ({ data }): Promise<RefereeVerdict> => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");
    const gateway = createLovableAiGatewayProvider(key);

    const transcript = data.transcript
      .map((t, i) => `${i + 1}. [${t.side.toUpperCase()}] ${t.text}`)
      .join("\n");

    const { text } = await generateText({
      model: gateway("openai/gpt-5.5"),
      system: SYSTEM,
      prompt: `Topic: ${data.topic}\n\nTranscript:\n${transcript}\n\nReturn the JSON verdict now.`,
    });

    let parsed: {
      logic: { pro: number; con: number };
      evidence: { pro: number; con: number };
      fallacies: { pro: string[]; con: string[] };
      winner: "pro" | "con" | "draw";
      commentary: string;
    };
    try {
      const cleaned = text.trim().replace(/^```json\s*|\s*```$/g, "");
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error("Referee returned unparseable output");
    }

    const proScore = Math.round((parsed.logic.pro + parsed.evidence.pro) / 2);
    const conScore = Math.round((parsed.logic.con + parsed.evidence.con) / 2);

    return { ...parsed, proScore, conScore };
  });
