// The input form: two text areas (resume + job description) and a submit button.
// It's a "controlled" form — React state holds the text, the parent owns submit.

interface Props {
  resume: string;
  jobDescription: string;
  loading: boolean;
  onResumeChange: (v: string) => void;
  onJobChange: (v: string) => void;
  onSubmit: () => void;
}

export function AnalyzerForm({
  resume,
  jobDescription,
  loading,
  onResumeChange,
  onJobChange,
  onSubmit,
}: Props) {
  const canSubmit = resume.trim() && jobDescription.trim() && !loading;

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) onSubmit();
      }}
    >
      <div className="form__grid">
        <label className="form__field">
          <span>Your résumé</span>
          <textarea
            value={resume}
            onChange={(e) => onResumeChange(e.target.value)}
            placeholder="Paste your résumé text here…"
          />
        </label>
        <label className="form__field">
          <span>Job description</span>
          <textarea
            value={jobDescription}
            onChange={(e) => onJobChange(e.target.value)}
            placeholder="Paste the job posting here…"
          />
        </label>
      </div>

      <button className="form__submit" type="submit" disabled={!canSubmit}>
        {loading ? "Analyzing…" : "Analyze match"}
      </button>
    </form>
  );
}
