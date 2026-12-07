# CodeSpot — Frontend Practice Studio

CodeSpot is an interactive, full-stack frontend practice platform built to help learners master **HTML**, **CSS**, and **Bootstrap** by debugging real layouts, comparing live output against target templates, and playing visual CSS layout games.

> **Extensible Task Library:** CodeSpot is **not limited** to the starter challenges currently in the repository. The platform is built so you can add **as many tasks, topics, categories, difficulty levels, and game levels as you want**. The HTML, CSS, and Bootstrap tasks currently included are simply the initial starter set added so far.

---

## Who This Project Helps

- **Beginners & Students:** Practice HTML structure, tables, forms, CSS Flexbox, CSS Transforms, CSS Grid, and Bootstrap layouts by fixing real code mistakes instead of starting from a blank page.
- **Self-Taught Frontend Developers:** Test responsive layouts side by side across Mobile (`375px`), Tablet (`768px`), and Desktop (`100%`) viewports and catch tag, attribute, and CSS bugs quickly.
- **Instructors, Mentors & Bootcamps:** Easily add unlimited custom debugging labs and layout exercises to fit any curriculum.

---

## What Features Are Built Right Now

### 1. User Accounts, Progress Tracking & Leaderboard
- Account registration and sign-in (`/api/auth/register`, `/api/auth/login`) with hashed passwords and signed session tokens.
- Per-user tracking of solved challenges, saved code drafts, total attempts, accuracy percentage, readiness level, and **Top Performers** rankings (`/api/leaderboard`).

### 2. Home Showcase (`Home`)
- Search command bar to jump straight to a topic or open the workspace.
- Interactive multi-device showcase demonstrating Mobile, Tablet, and Desktop views.
- Curriculum card deck and live template previewer by track (`All`, `HTML`, `CSS`, `Bootstrap`).

### 3. Extensible Challenge Catalog (`Challenges`)
- Browse, search, and filter available tasks by track (`All`, `HTML`, `CSS`, `Bootstrap`) and difficulty (`Basic`, `Medium`, `Hard`).
- Starter tasks currently added cover:
  - **HTML:** Tables (Basic, Medium, Hard) and Forms (Basic, Medium, Hard)
  - **CSS:** Flexbox & Responsive Offcanvas (Basic, Medium, Hard) and CSS Transforms (Basic, Medium, Hard)
  - **Bootstrap:** Responsive Grids (Basic, Medium, Hard) and Mobile Offcanvas Navbar
- View live completion badges and the **Top Performers** leaderboard on the same page.

### 4. Split-Pane Coding Workspace (`Workspace`)
- **Target vs. Live Preview Pane:** Switch between **Dual View** (Target and Live side by side), **Live Preview**, or **Target**, and test breakpoints using **Desktop (`100%`)**, **Tablet (`768px`)**, and **Mobile (`375px`)** toggles.
- **VS Code-Style Editor (`VsCodeEditor`):** Syntax-highlighted HTML/CSS editing, line numbers, code formatting, copy, reset, auto-saved drafts, and inline mistake highlighting.
- **Live Match % & Verification:** Real-time match percentage, mistake count badge, stopwatch timer, Light/Dark workspace theme switch, and **Check Code** verification with completion modal and confetti.
- **Code Hints & Line Guide Drawer (`Hints`):** Line-by-line mistake cards with jump-to-line navigation, one-click **Apply Fix** / **Fix All**, preset troubleshooting prompts, and custom line Q&A (using local diagnostics by default, or Google Gemini when `GEMINI_API_KEY` is configured).
- **Topic Walkthrough Modal:** Built-in topic concept viewer linked from the workspace.

### 5. Interactive Visual CSS Games (`CSS Games`)
- **Flexbox Pond:** Progressive CSS Flexbox levels where you write Flexbox properties to align frogs onto matching lilypads, complete with quick property chips and hints.
- **Grid Garden:** Progressive CSS Grid levels where you write Grid properties to align garden plots and carrots.

---

## How the Application Runs Right Now

1. **Frontend (`React 19 + Vite 8 + Tailwind CSS v4`):**
   - Users first land on the authentication screen (`StudioAuthPage`), then move across **Home**, **Challenges**, **CSS Games**, and **Workspace** inside a single-page application (`PracticeStudioApp`).
   - All live code previews run inside sandboxed `<iframe>` containers so learners see layout changes immediately without reloading the page.
2. **Backend (`Node.js + Express 5`):**
   - Handles authentication (`/api/auth/*`), studio items and metrics (`/api/studio`), challenge verification and draft saving (`/api/challenges/:id/*`), leaderboard (`/api/leaderboard`), topic APIs (`/api/topics/*`), and line-by-line guidance (`/api/ai/line-assist`, `/api/ai/assist`, `/api/ai-mentor`).
3. **Storage & Persistence:**
   - **Default Mode (Zero DB Setup):** Uses local JSON file storage (`server/data/db.json` locally, or `/tmp/codespot-data/db.json` in serverless environments).
   - **Optional MongoDB Mode:** Set `USE_MONGO=true` and `MONGODB_URI` to persist users, progress, and items in MongoDB / MongoDB Atlas via Mongoose.
   - **Client Draft Backup:** `studioService.js` also caches drafts locally in browser `localStorage` for smooth editing.
4. **Local vs. Production Execution:**
   - **Local Development (`npm run dev:all`):** Runs Vite (`http://localhost:5173`) and Express (`http://localhost:5000`) concurrently via `scripts/dev-runner.js`, with Vite proxying `/api/*` requests to Express.
   - **Production Build (`npm run build && npm start`):** Builds static assets into `dist/` and serves both the React app and `/api/*` routes from Express.
   - **Vercel (`vercel.json` + `api/index.js`):** Serves static `dist/` files directly and routes all `/api/*` calls through the serverless Express handler in `api/index.js`.

---

## Technologies Used

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React, Three.js, AOS, `canvas-confetti`, `@fontsource/edu-qld-beginner` |
| **Backend** | Node.js, Express 5, `cors`, `dotenv`, `multer`, Node built-in `crypto` |
| **Database / Storage** | Local JSON FileStore (`server/db.js`), optional MongoDB + Mongoose 9 |
| **Diagnostics & AI** | Custom HTML/CSS mistake analyzer & rule evaluator (`src/utils/codeMistakeAnalyzer.js`, `src/utils/formatHtmlCss.js`), optional Google Gemini API (`server/services/geminiTemplateAnalyzer.js`) |
| **Tooling & Hosting** | Oxlint (`oxlint`), Vercel (`vercel.json`, `api/index.js`), Render (`render.yaml`) |

---

## How to Use CodeSpot (Step by Step)

### A. For Learners (Using the App)
1. **Open the App:** Visit your deployed Vercel URL (or `http://localhost:5173` when running locally).
2. **Sign In or Create an Account:** Enter your **Full Name**, **Email Address**, and **Password** on the **Create Account** tab (or sign in with an existing account).
3. **Pick a Task or Game:**
   - Open **Challenges** from the top-right menu to filter tasks by **HTML**, **CSS**, or **Bootstrap** and difficulty (**Basic**, **Medium**, **Hard**).
   - Or open **CSS Games** to practice Flexbox (**Flexbox Pond**) and CSS Grid (**Grid Garden**) visually.
4. **Code & Compare Live:**
   - In **Workspace**, compare the **Target Goal Template** with your **Live Preview**.
   - Toggle **Desktop (`100%`)**, **Tablet (`768px`)**, and **Mobile (`375px`)** viewports to inspect responsive behavior.
   - Edit code in the **Code Editor** on the right—drafts save automatically.
5. **Debug with Hints & Verify:**
   - Click **Hints** to open the **Code Hints & Line Guide** drawer, jump to specific lines, ask a question, or apply a fix.
   - Click **Check Code** when ready to verify all rules and update your solved count and leaderboard score.

### B. For Developers (Running Locally)

**Prerequisites:** Node.js (v20+ recommended) and npm.

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/lavanyanethala/CodeSpot.git
   cd CodeSpot
   npm install
   ```

2. **Optional environment configuration:**
   ```bash
   cp .env.example .env
   ```
   CodeSpot works out of the box with no `.env` file (using JSON file storage and built-in diagnostics). Configure `.env` only if you want custom settings:
   - `PORT` — Express server port (default `5000`)
   - `GEMINI_API_KEY` & `GEMINI_MODEL` — Enable live Gemini responses in the Hints drawer
   - `USE_MONGO=true` & `MONGODB_URI` — Connect to MongoDB / MongoDB Atlas instead of JSON file storage

3. **Start the development servers (Frontend + Backend together):**
   ```bash
   npm run dev:all
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000` (health check at `http://localhost:5000/api/health`)

4. **Other useful commands:**
   - `npm run lint` — Check code with Oxlint
   - `npm run build` — Build production client bundle to `dist/`
   - `npm start` — Run Express serving `dist/` and `/api/*`

### C. How to Add More Tasks, Challenges & Game Levels

Because challenges are data-driven, you can add as many tasks as you want without changing the workspace UI:

1. **Add new HTML / CSS / Bootstrap workspace tasks** in `src/data/frontendTemplatesData.js` by appending a new object to `FRONTEND_TEMPLATES`:
   ```js
   {
     id: 'css-grid-card-basic',
     category: 'CSS', // 'HTML' | 'CSS' | 'BOOTSTRAP'
     topic: 'Grid Cards',
     subtopic: 'Grid Cards · Basic',
     title: 'CSS Grid Basic: Responsive Card Layout',
     difficulty: 'Basic', // 'Basic' | 'Medium' | 'Hard'
     summary: 'Short summary shown in the catalog card.',
     objective: 'What the learner needs to fix or build.',
     errorlessHtml: '<!-- Complete target solution HTML/CSS -->',
     starterCode: '<!-- Broken or starter HTML/CSS for the learner -->',
     expectedRules: [
       {
         id: 'rule-grid-display',
         shortLabel: 'Enable CSS Grid',
         description: 'Use display: grid on the container',
         hint: 'Add display: grid; inside the container selector.',
         pattern: 'display\\s*:\\s*grid'
       }
     ],
     hints: ['Add display: grid; to turn the container into a grid.']
   }
   ```
2. **Add new visual game levels** in `src/data/frontendGamesData.js` inside `GAME_TRACKS` (`flexbox` or `grid`).
3. **Add or customize seeded backend items** in `server/seedChallenges.js` if seeding database items directly.

---

## Project Structure

```text
CodeSpot/
├── api/
│   └── index.js                 # Vercel serverless function wrapping Express
├── public/                      # Public static assets
├── scripts/
│   └── dev-runner.js            # Runs Express API + Vite dev server concurrently
├── server/
│   ├── config/                  # Topic DB connection helpers
│   ├── data/                    # Runtime JSON data store (gitignored)
│   ├── models/                  # Mongoose models (User, StudioItem, UserProgress, TopicModule)
│   ├── rag/                     # Retrieval helpers for topic AI guidance
│   ├── routes/                  # /api/topics and /api/ai route handlers
│   ├── seed/                    # Topic seed data
│   ├── services/                # Gemini analyzer & deterministic fallback helpers
│   ├── db.js                    # JSON FileStore + optional MongoDB connection
│   ├── seedChallenges.js        # Default studio item seed data
│   └── index.js                 # Main Express server & API routes
├── src/
│   ├── assets/showcase/         # Showcase illustrations and cards
│   ├── components/              # Auth, Navbar, Showcase, Grid, Workspace, Games, Editor
│   ├── data/                    # Extensible challenges, CSS game levels, and syllabus data
│   ├── services/                # studioService (API requests + localStorage fallback)
│   ├── utils/                   # Rule evaluation, HTML/CSS formatter, mistake analyzer
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
├── render.yaml
├── vercel.json
└── vite.config.js
```

---

## Deploying to Vercel

1. Push your code to GitHub.
2. Connect the repository to Vercel (already configured via `vercel.json` and `api/index.js`).
3. *(Recommended for persistent cloud accounts & progress)* Set `USE_MONGO=true` and `MONGODB_URI` (for example, a MongoDB Atlas connection string) in **Project Settings → Environment Variables**, since serverless `/tmp` storage is ephemeral across cold starts.
4. Optionally add `GEMINI_API_KEY` and `GEMINI_MODEL` for live Gemini hints in production.
