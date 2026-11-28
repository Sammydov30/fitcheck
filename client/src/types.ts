// The analysis result shape returned by the server. This mirrors the server's
// Zod schema. (In a larger project you'd share these types via a package;
// here we keep a small, documented copy for simplicity.)

export interface Suggestion {
  original?: string;
  improved: string;
}

export interface Analysis {
  matchScore: number;
  summary: string;
  strengths: string[];
  gaps: string[];
  missingKeywords: string[];
  suggestions: Suggestion[];
}
