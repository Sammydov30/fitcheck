// The AI layer: calls an OpenAI-compatible API, asks for JSON, then extracts
// and validates it. The API key lives here on the SERVER — never in the browser.

import { ANALYZER_SYSTEM, buildAnalyzerPrompt } from "./prompt";
import { analysisSchema, type Analysis } from "./schema";

const BASE_URL = (
  process.env.FITCHECK_BASE_URL ?? "https://api.groq.com/openai/v1"
).replace(/\/+$/, "");
const MODEL = process.env.FITCHECK_MODEL ?? "llama-3.3-70b-versatile";

/** Thrown for any analysis failure; the route turns it into a clean HTTP error. */
export class AnalysisError extends Error {}

/**
 * Pull a JSON object out of the model's text reply. Handles the common cases
 * where a model wraps JSON in ```code fences``` or adds stray text around it.
 * Pure function (no network) — easy to unit-test.
 */
export function extractJson(text: string): unknown {
  // If the reply is fenced, prefer the fenced section.
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenceMatch ? fenceMatch[1] : text;

  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) {
    throw new AnalysisError("No JSON object found in the AI response.");
  }
  try {
    return JSON.parse(candidate.slice(start, end + 1));
  } catch {
    throw new AnalysisError("The AI response was not valid JSON.");
  }
}

export async function analyzeResume(
  resume: string,
  jobDescription: string
): Promise<Analysis> {
  const apiKey =
    process.env.FITCHECK_API_KEY ??
    process.env.GROQ_API_KEY ??
    process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new AnalysisError(
      "Server is missing an API key. Set FITCHECK_API_KEY in the server's .env."
    );
  }

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: ANALYZER_SYSTEM },
          { role: "user", content: buildAnalyzerPrompt(resume, jobDescription) },
        ],
      }),
    });
  } catch (err) {
    throw new AnalysisError(`Could not reach the AI provider: ${String(err)}`);
  }

  if (!response.ok) {
    let detail = `AI provider returned HTTP ${response.status}.`;
    try {
      const body = (await response.json()) as { error?: { message?: string } };
      detail = body.error?.message ?? detail;
    } catch {
      /* non-JSON error body; keep the generic message */
    }
    throw new AnalysisError(detail);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content ?? "";

  const parsed = extractJson(content);
  const result = analysisSchema.safeParse(parsed);
  if (!result.success) {
    throw new AnalysisError("The AI returned data in an unexpected shape.");
  }
  return result.data;
}
