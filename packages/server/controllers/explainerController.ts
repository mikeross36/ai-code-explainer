import type { Request, Response } from "express";
import OpenAI from "openai";
import { explainCodeSchema } from "../schemas/explainerSchema";
import type { ChatCompletionMessageParam } from "openai/resources/index";
import logger from "../utils/logger";

const apiUrl = process.env.NEBIUS_API_URL as string;
const apiKey = process.env.NEBIUS_API_KEY as string;
const llm = process.env.LLM as string;

const client = new OpenAI({
  baseURL: apiUrl,
  apiKey: apiKey,
});

export async function explainCode(req: Request, res: Response) {
  const parsed = explainCodeSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.message });
  }
  const { code, language } = parsed.data;
  try {
    const messages: ChatCompletionMessageParam[] = [
      {
        role: "user",
        content: `Explain this ${language || ""} code in simple terms:n\`\`\`${
          language || ""
        }\n${code}\n\`\`\``,
      },
    ];
    const response = await client.chat.completions.create({
      model: llm,
      messages,
      temperature: 0.3,
      max_tokens: 800,
    });
    if (!response || !response.choices) {
      logger.error("No explanation from OpenAI");
      throw new Error("No explanation from OpenAI");
    }
    const explanation = response.choices[0]?.message.content;
    return res
      .status(200)
      .json({ explanation, language: language || "unknown" });
  } catch (err) {
    if (err instanceof Error) {
      logger.error(err.message);
    } else {
      logger.error(`Unknown error: ${err}`);
    }
    return res.status(500).json({ error: "Internal server error" });
  }
}
