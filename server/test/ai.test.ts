import { describe, expect, it } from "vitest";
import { extractJson, AnalysisError } from "../src/ai";

describe("extractJson", () => {
  it("parses a plain JSON object", () => {
    expect(extractJson('{"matchScore": 80}')).toEqual({ matchScore: 80 });
  });

  it("parses JSON wrapped in code fences", () => {
    const text = "Here you go:\n```json\n{\"a\": 1}\n```\nThanks!";
    expect(extractJson(text)).toEqual({ a: 1 });
  });

  it("parses JSON with surrounding prose", () => {
    expect(extractJson("Result: {\"b\": 2} done")).toEqual({ b: 2 });
  });

  it("throws when there is no JSON", () => {
    expect(() => extractJson("no json here")).toThrow(AnalysisError);
  });

  it("throws on malformed JSON", () => {
    expect(() => extractJson("{ not: valid }")).toThrow(AnalysisError);
  });
});
