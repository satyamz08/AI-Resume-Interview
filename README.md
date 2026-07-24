# AI Resume & Interview Coach

> **Status:** Phases 1–4 complete (architecture, folder structure, backend foundation + auth, full frontend). Phases 5–12 (Gemini AI integration, streaming, DB wiring for AI features, Docker, AWS deployment, tests, full README, concept note) are still in progress.
>
> This is an interim README. A complete one — with installation, environment variables, Docker instructions, AWS deployment steps, and screenshots — will be generated in **Phase 11**.

## Project layout

```
ai-resume-interview-coach/
├── backend/     FastAPI app — auth is fully working; AI feature routes land in Phase 5
└── frontend/    React + Vite app — all 10 pages built; AI features call real endpoints
                 that don't exist yet, so they'll error until Phase 5 is done
```

This is a **single-container** project: in production, the FastAPI backend serves the
built frontend directly (see `backend/app/main.py`). In local development, run them
as two separate dev servers — Vite proxies `/api` calls to FastAPI (see
`frontend/vite.config.ts`).

## Running locally right now

**Backend** (working — auth endpoints are live):
```bash
cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env   # fill in JWT_SECRET_KEY and GEMINI_API_KEY
uvicorn app.main:app --reload
```
Visit `http://127.0.0.1:8000/docs` for interactive API docs.

**Frontend** (working — UI is complete, AI pages will error until Phase 5):
```bash
cd frontend
npm install
npm run dev
```
Visit `http://localhost:5173`.

## What's not built yet

- `/api/resume/*`, `/api/cover-letter`, `/api/interview`, `/api/skills`, `/api/chat`, `/api/history` backend routes
- The Gemini `AIProvider` implementation and prompt templates
- SSE streaming wiring end-to-end
- Dockerfile / docker-compose.yml
- AWS App Runner deployment config
- Automated tests
- Final polished README, architecture docs, and the academic Concept Note / Project Report
