// Renders the analysis: the score ring + summary, then columns of strengths and
// gaps, a row of missing-keyword chips, and the suggested bullet rewrites.

import type { Analysis } from "../types";
import { ScoreRing } from "./ScoreRing";

export function ResultView({ result }: { result: Analysis }) {
  return (
    <section className="result">
      <div className="result__header">
        <ScoreRing score={result.matchScore} />
        <p className="result__summary">{result.summary}</p>
      </div>

      <div className="result__columns">
        <div className="card card--good">
          <h3>✅ Strengths</h3>
          <ul>
            {result.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="card card--gap">
          <h3>⚠️ Gaps</h3>
          <ul>
            {result.gaps.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </div>
      </div>

      {result.missingKeywords.length > 0 && (
        <div className="card">
          <h3>🔑 Missing keywords</h3>
          <div className="chips">
            {result.missingKeywords.map((k, i) => (
              <span key={i} className="chip">
                {k}
              </span>
            ))}
          </div>
        </div>
      )}

      {result.suggestions.length > 0 && (
        <div className="card">
          <h3>✍️ Suggested bullet improvements</h3>
          <ul className="suggestions">
            {result.suggestions.map((s, i) => (
              <li key={i}>
                {s.original && <p className="suggestions__before">{s.original}</p>}
                <p className="suggestions__after">{s.improved}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
