# Contributing to FastAPI + Next.js Agent Starter

Thanks for your interest in contributing! This project is intentionally lightweight and easy to run locally with zero external accounts or API keys.

## Local Setup

### Backend (Python 3.11+ & `uv`)
```bash
cd backend
uv run --extra dev pytest -v
uv run --extra dev ruff check app tests
uv run uvicorn app.main:app --reload --port 8000
```

### Frontend (Node 22+)
```bash
cd frontend
npm install
npm run typecheck
npm run build
npm run dev
```

## Pull Request Guidelines

- Pick an open, unassigned issue (especially `good first issue` or `help wanted`) and comment `/assign` before opening a PR so the bot assigns it to you.
- To give more people a chance to contribute, please take **one `good first issue` at a time** per contributor.
- Keep PRs focused and include tests for new behavior.
- Make sure backend (`pytest`, `ruff check`) and frontend (`npm run typecheck`, `npm run build`) pass cleanly before submitting.
- Reference the issue in your commit or PR description (e.g. `Fixes #1`).
