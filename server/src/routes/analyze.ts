// POST /api/analyze — validates the request, runs the analysis, returns JSON.
// All input validation happens here so bad requests never reach the AI call.

import { Router } from "express";
import { analyzeResume, AnalysisError } from "../ai";

export const analyzeRouter = Router();

const MAX_CHARS = 20000;

analyzeRouter.post("/analyze", async (req, res) => {
  const { resume, jobDescription } = req.body ?? {};

  if (
    typeof resume !== "string" ||
    typeof jobDescription !== "string" ||
    !resume.trim() ||
    !jobDescription.trim()
  ) {
    return res
      .status(400)
      .json({ error: "Both 'resume' and 'jobDescription' are required." });
  }

  if (resume.length > MAX_CHARS || jobDescription.length > MAX_CHARS) {
    return res
      .status(413)
      .json({ error: `Inputs must be under ${MAX_CHARS} characters each.` });
  }

  try {
    const analysis = await analyzeResume(resume, jobDescription);
    return res.json(analysis);
  } catch (err) {
    const message =
      err instanceof AnalysisError ? err.message : "Unexpected server error.";
    return res.status(502).json({ error: message });
  }
});
