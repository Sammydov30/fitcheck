// The Express server. Loads env vars, wires up middleware and the /api routes,
// then listens. Run with `npm run dev` (auto-reload) or `npm start` (built).

import "dotenv/config";
import cors from "cors";
import express from "express";
import { analyzeRouter } from "./routes/analyze";

const app = express();

app.use(cors()); // allow the client dev server to call us
app.use(express.json({ limit: "1mb" })); // parse JSON request bodies

// A simple health check — handy for uptime monitors and for testing the server.
app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api", analyzeRouter);

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => {
  console.log(`FitCheck API listening on http://localhost:${port}`);
});
