// Top-level component: holds the form state, calls the API, and shows loading,
// error, or result states.

import { useState } from "react";
import { analyze } from "./api";
import { AnalyzerForm } from "./components/AnalyzerForm";
import { ResultView } from "./components/ResultView";
import type { Analysis } from "./types";

export default function App() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Analysis | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const analysis = await analyze(resume, jobDescription);
      setResult(analysis);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>✓ FitCheck</h1>
        <p>See how well your résumé matches a job — and how to improve it.</p>
      </header>

      <AnalyzerForm
        resume={resume}
        jobDescription={jobDescription}
        loading={loading}
        onResumeChange={setResume}
        onJobChange={setJobDescription}
        onSubmit={handleSubmit}
      />

      {error && <p className="banner banner--error">⚠️ {error}</p>}

      {loading && (
        <p className="banner">Analyzing your résumé against the job…</p>
      )}

      {result && <ResultView result={result} />}

      <footer className="footer">
        Built with React + Express · the API key stays on the server.
      </footer>
    </div>
  );
}
