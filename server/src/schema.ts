// The exact shape we expect the AI to return. We validate the model's JSON
// against this with Zod — so if the AI ever returns something malformed, we
// catch it instead of sending garbage to the frontend.

import { z } from "zod";

export const analysisSchema = z.object({
  matchScore: z.number().min(0).max(100),
  summary: z.string(),
  strengths: z.array(z.string()),
  gaps: z.array(z.string()),
  missingKeywords: z.array(z.string()),
  suggestions: z.array(
    z.object({
      original: z.string().optional(),
      improved: z.string(),
    })
  ),
});

// Infer a TypeScript type straight from the schema — one source of truth.
export type Analysis = z.infer<typeof analysisSchema>;
