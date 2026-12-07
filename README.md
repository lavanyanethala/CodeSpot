# CodeSpot — Frontend Practice Studio

CodeSpot is a full-stack interactive frontend practice studio for learning **HTML**, **CSS**, and **Bootstrap** through hands-on coding challenges, visual CSS layout games, real-time mistake analysis, and live multi-viewport previews.

---

## Features

- **Interactive Practice Workspace**
  - **16 curated challenges** across **HTML** (6), **CSS** (6), and **Bootstrap** (4) spanning Basic, Medium, and Hard difficulty tiers.
  - Code editor with line numbers, live rendered preview (`Desktop`, `Tablet`, `Mobile` viewports), light/dark preview toggle, and draft persistence.
  - Automated rule verification, inline code mistake diagnostics (`codeMistakeAnalyzer`), one-click line/auto-fix helpers, and AI-assisted guidance endpoints.
  - Integrated topic video walkthrough modal linked to syllabus concepts.
- **Visual CSS Games (`FrontendGamesArena`)**
  - **Flexbox Pond** — 12 progressive levels teaching CSS Flexbox alignment and distribution.
  - **Grid Garden** — 20 progressive levels teaching CSS Grid placement, spans, and tracks.
- **User Accounts, Progress & Leaderboard**
  - Registration and sign-in (`/api/auth/register`, `/api/auth/login`) with signed session tokens.
  - Tracks solved challenges, saved drafts, attempts, accuracy percentage, readiness level, and **Top Performers** leaderboard rankings.
- **Resilient Storage**
  - Uses local JSON disk storage (`server/data/db.json`) out of the box with zero database setup required.
  - Supports MongoDB / MongoDB Atlas via Mongoose when `USE_MONGO=true` and `MONGODB_URI` are configured.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Lucide React, Three.js, AOS, Canvas Confetti
- **Backend:** Node.js, Express 5, Mongoose (optional), Multer, dotenv
- **Linting:** Oxlint
- **Deployment:** Vercel (`vercel.json` + `api/index.js`) and Render (`render.yaml`)

---

## Project Structure

```text
CodeSpot/
├── api/
│   └── index.js                 # Vercel serverless function wrapping the Express app
├── public/                      # Static assets
├── scripts/
│   └── dev-runner.js            # Launches Express API + Vite dev server concurrently
├── server/
│   ├── config/                  # Topic DB configuration
│   ├── data/                    # Runtime JSON data store (gitignored)
│   ├── models/                  # Mongoose schemas (User, StudioItem, UserProgress, Topic)
│   ├── rag/                     # Retrieval & guidance helpers for AI assistance
│   ├── routes/                  # /api/topics and /api/ai route handlers
│   ├── seed/                    # Seed data & initializers
│   ├── services/                # Template & Gemini analyzer services
│   ├── db.js                    # JSON FileStore + optional MongoDB connector
│   └── index.js                 # Express server & API routes
├── src/
│   ├── assets/showcase/         # Showcase illustrations and cards
│   ├── components/              # Auth, Navbar, Showcase, Grid, Workspace, Games, Editor
│   ├── data/                    # Challenges, games, syllabus, and default items
│   ├── services/                # Client studioService (API + local fallback)
│   ├── utils/                   # HTML/CSS formatting, rule evaluator, mistake analyzer
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
├── render.yaml
├── vercel.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended) and **npm**

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in values as needed:

```bash
cp .env.example .env
```

Available environment variables:

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Express API port (defaults to `5000`) |
| `GEMINI_API_KEY` | No | Google Gemini API key for AI guidance features |
| `GEMINI_MODEL` | No | Gemini model name (e.g. `gemini-3-flash-preview`) |
| `USE_MONGO` | No | Set to `true` to connect to MongoDB instead of JSON file storage |
| `MONGODB_URI` | No | MongoDB / MongoDB Atlas connection string (used when `USE_MONGO=true`) |

### 3. Run in Development

Start both the Express API (`http://localhost:5000`) and Vite frontend (`http://localhost:5173`) together:

```bash
npm run dev:all
```

In development, Vite proxies `/api/*` requests to `http://127.0.0.1:5000`.

### 4. Build & Run Production Bundle

```bash
npm run build
npm start
```

When `dist/` exists, `server/index.js` serves both the API and the built React application from a single server.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev:all` | Run Express API and Vite dev server concurrently |
| `npm run dev` | Run Vite frontend dev server only |
| `npm run server` | Run Express API server only |
| `npm start` | Start production Express server (serves `dist/` + `/api`) |
| `npm run build` | Build production frontend bundle to `dist/` |
| `npm run preview` | Preview the built frontend bundle locally |
| `npm run lint` | Lint codebase with Oxlint |

---

## Key API Endpoints

- `GET /api/health` — Service health & storage mode (`json` or `mongodb`)
- `POST /api/auth/register` — Create a new learner account
- `POST /api/auth/login` — Sign in with email or username
- `GET /api/auth/me` — Fetch authenticated user profile
- `GET /api/studio` — Fetch studio challenges and user progress/metrics
- `GET /api/leaderboard` — Fetch Top Performers leaderboard
- `POST /api/challenges/:id/submit` — Verify solution & record progress
- `POST /api/challenges/:id/save-draft` — Persist workspace code draft
- `POST /api/ai/line-assist` / `POST /api/ai/assist` / `POST /api/ai-mentor` — Workspace diagnostics & AI hints

---

## Deploying to Vercel

This repository includes `vercel.json` and `api/index.js`:

- Builds the frontend via `npm run build` into `dist/`
- Routes `/api/(.*)` requests to the Express serverless handler at `api/index.js`
- Routes client-side routes to `/index.html`

> **Note on Serverless Persistence:** On Vercel serverless functions, local filesystem storage uses ephemeral `/tmp`. For persistent accounts and progress across deployments, configure `USE_MONGO=true` and `MONGODB_URI` (e.g., MongoDB Atlas) in your Vercel project environment variables.
