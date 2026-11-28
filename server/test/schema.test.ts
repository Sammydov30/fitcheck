import { describe, expect, it } from "vitest";
import { analysisSchema } from "../src/schema";

const valid = {
  matchScore: 72,
  summary: "Strong overall fit.",
  strengths: ["React experience"],
  gaps: ["No Kubernetes"],
  missingKeywords: ["CI/CD"],
  suggestions: [{ improved: "Led migration to TypeScript across 5 services." }],
};

describe("analysisSchema", () => {
  it("accepts a well-formed analysis", () => {
    expect(analysisSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a score above 100", () => {
    const bad = { ...valid, matchScore: 150 };
    expect(analysisSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects a missing required field", () => {
    const { summary, ...bad } = valid;
    void summary;
    expect(analysisSchema.safeParse(bad).success).toBe(false);
  });

  it("allows an optional 'original' on suggestions", () => {
    const withOriginal = {
      ...valid,
      suggestions: [{ original: "Did stuff", improved: "Shipped X to prod" }],
    };
    expect(analysisSchema.safeParse(withOriginal).success).toBe(true);
  });
});
