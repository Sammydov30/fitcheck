// The one function the UI uses to talk to our backend. Note there's NO API key
// here — the browser only ever calls our own server at /api/analyze.

import type { Analysis } from "./types";

export async function analyze(
  resume: string,
  jobDescription: string
): Promise<Analysis> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resume, jobDescription }),
  });

  // The server always replies with JSON — either the analysis or { error }.
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      (data as { error?: string }).error ?? `Request failed (${response.status})`
    );
  }
  return data as Analysis;
}
