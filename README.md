# ✓ FitCheck — AI Resume Match Analyzer

[![CI](https://github.com/Sammydov30/fitcheck/actions/workflows/ci.yml/badge.svg)](https://github.com/Sammydov30/fitcheck/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![React](https://img.shields.io/badge/React-18-61dafb)
![Express](https://img.shields.io/badge/Express-4-000000)
![License](https://img.shields.io/badge/License-MIT-green)

Paste your résumé and a job description — FitCheck uses an LLM to score the
**match**, list your **strengths** and **gaps**, surface **missing keywords**,
and suggest **stronger résumé bullets**. A full-stack app: **React** frontend,
**Express** API, and an **AI key that never leaves the server**.

<!-- Add a screenshot here once running: ![FitCheck](docs/screenshot.png) -->

## 🏗️ Architecture

```
client/  React + TypeScript + Vite        server/  Express + TypeScript
   │  fetch("/api/analyze")                   │  POST /api/analyze
   └──────────── dev proxy :5173 ──►  :3001 ──┘
                                              │  validates input (Zod)
                                              │  calls the AI provider
                                              └─ validates the AI's JSON (Zod)
```

The browser **never** sees an API key — it only calls our own `/api/analyze`.
The server holds the key and talks to the AI provider. This is the standard,
secure pattern for production web apps.

## 🧰 Tech Stack

| Layer    | Tech                                            |
| -------- | ----------------------------------------------- |
| Frontend | React 18, TypeScript, Vite                      |
| Backend  | Node, Express, TypeScript                       |
| Validation | Zod (request + AI-response validation)        |
| AI       | OpenAI-compatible Chat Completions (JSON mode)  |
| Tests    | Vitest (server)                                 |
| Tooling  | npm workspaces, GitHub Actions CI               |

## 🚀 Getting Started

```bash
# 1. Install everything (both workspaces) from the repo root
npm install

# 2. Give the server an API key (free from https://console.groq.com/keys)
cp server/.env.example server/.env
#   then edit server/.env and set FITCHECK_API_KEY=...

# 3. Run the client AND server together
npm run dev
```

- Client: http://localhost:5173
- API: http://localhost:3001 (health check at `/api/health`)

Paste a résumé and a job description, click **Analyze match**, and you'll get a
scored breakdown.

## 📦 Scripts (run from the repo root)

| Command | What it does |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Run server + client together             |
| `npm run build`   | Type-check & build both                  |
| `npm test`        | Run the server's unit tests              |

## 🧪 What's Tested

The server's pure logic is unit-tested with Vitest:
- `extractJson` — robustly pulls JSON out of the AI's reply (fenced, prose, etc.)
- `analysisSchema` — rejects malformed AI output before it reaches the client

## 📄 License

MIT
