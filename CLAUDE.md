# CLAUDE.md

Guidance for AI assistants (Claude Code and others) working in this repository.

## Project Overview

Marketing/portfolio website for **K&G Visual Merchandising** (kng.com.tr), a
company that designs retail displays, pop-up installations, and visual
merchandising projects. The repo was scaffolded on the Emergent platform
(FastAPI + React + MongoDB base image).

The product is a single-page marketing site plus:
- A working **contact form** that persists inquiries to a database.
- A password-protected **admin panel** (`/admin`) to review, filter, update,
  and delete inquiries.

Most page content (services, technical capabilities, project galleries) is
**static data hardcoded in the frontend** — see `frontend/src/data/`.

## Repository Layout

This repo contains **multiple parallel implementations** of the same product.
Know which one you are editing before making changes.

| Path | What it is | Status / when to use |
|------|-----------|----------------------|
| `frontend/` | React SPA (Create React App + CRACO). **The primary, active app.** | Edit this for the live site. |
| `backend/` | FastAPI backend. Two variants coexist here (see below). | Edit for the API used by the React app. |
| `backend_php/` | Plain PHP + MySQL reimplementation of the same API. | For shared/Plesk hosting where Python isn't available. |
| `wordpress_theme/` | WordPress theme (v1). | Legacy alternative delivery. |
| `wordpress_theme_v2/` | WordPress theme (v2.0.0, "fully working"). | Preferred WordPress variant if working in WP. |
| `tests/` | Python test package root (currently just `__init__.py`). | |
| `test_reports/`, `test_result.md` | Emergent testing-agent state and reports. | See "Testing" below. |
| `memory/`, `.emergent/` | Emergent platform metadata. | Do not hand-edit unless asked. |
| `contracts.md` | API contract / integration spec for the backend features. | Reference when changing the API. |
| `*_DEPLOYMENT_GUIDE.md`, `*_GUIDE.md` | Deployment docs for PHP/Plesk/MySQL/WordPress. | |

Pick one stack per task. Don't mirror a change across PHP + FastAPI + WordPress
unless explicitly asked — they are independent deployment targets.

## Backend: two FastAPI variants

`backend/` ships both a MongoDB version and a MySQL version side by side:

- **MongoDB (default / active):** `server.py`, `models.py`,
  `routes/contact.py`, `requirements.txt`. Uses `motor` (async) + `pymongo`.
  Started as `server:app`.
- **MySQL (alternative):** `server_mysql.py`, `models_mysql.py`,
  `database_mysql.py`, `create_tables.py`, `routes/contact_mysql.py`,
  `requirements_mysql.txt`. Uses SQLAlchemy.

The Emergent base image runs the **MongoDB** version. Assume `server.py` is the
live backend unless the task says otherwise.

## Architecture & Conventions

### Frontend (`frontend/`)
- **Stack:** React 19, React Router v7, Tailwind CSS 3, shadcn/ui (Radix
  primitives), lucide-react icons, axios, react-hook-form + zod, sonner/toast.
- **Tooling:** CRACO wraps CRA. Scripts: `yarn start`, `yarn build`,
  `yarn test`. **Yarn is the package manager** (see `packageManager` in
  `package.json`) — use `yarn`, not `npm`.
- **Path alias:** `@` → `frontend/src` (configured in `craco.config.js` and
  `jsconfig.json`). Prefer `@/components/...` imports.
- **Routing:** all routes declared in `src/App.js`. Pages live in `src/pages/`,
  reusable sections/components in `src/components/`, shadcn primitives in
  `src/components/ui/`.
- **Page composition:** `HomePage.jsx` is a vertical stack of section
  components (`HeroSection`, `CategoryShowcase`, `ContactSection`, etc.). Add
  new homepage sections as components and compose them there.
- **Static content:** project/portfolio content lives in
  `src/data/projectsData.js` (organized by sector: retail, etc.) and
  `src/data/projectDetailsData.js`. Update these to change gallery content —
  they are not fetched from the API.
- **Admin auth (client):** `src/contexts/AdminAuthContext.jsx` stores the admin
  token in `localStorage` (`admin_token`) and exposes `login`/`logout`/
  `isAuthenticated`. Admin pages are `AdminLogin.jsx` and `AdminDashboard.jsx`.
- **Backend URL:** always read from `process.env.REACT_APP_BACKEND_URL` (set in
  `frontend/.env`). **Never hardcode** the API host. All API paths are prefixed
  with `/api`.
- **Visual edits:** `@emergentbase/visual-edits` is wired into CRACO in dev
  mode only. Leave that block intact.

### Backend (`backend/` — MongoDB variant)
- **Stack:** FastAPI, motor/pymongo, pydantic v2, python-dotenv.
- **Routing convention:** all routes are mounted under an `APIRouter(prefix="/api")`.
  This `/api` prefix is required for the frontend and ingress routing — keep it.
- **Route modules:** feature routes live in `backend/routes/` and are included
  via `api_router.include_router(...)`. The DB handle is injected by calling
  `contact.set_db(db)` from `server.py` (routes hold a module-level `db`).
- **Models:** pydantic models in `models.py`. IDs are UUID strings
  (`inquiry_id`), not Mongo `_id`; queries project out `_id` with
  `{"_id": 0}`.
- **Admin auth (server):** simple bearer-token check against
  `ADMIN_TOKEN` env var (`Authorization: Bearer <token>`). Login compares a raw
  password body against `ADMIN_PASSWORD`. This is intentionally lightweight, not
  a real auth system.
- **Config:** environment from `backend/.env` — `MONGO_URL`, `DB_NAME`,
  `CORS_ORIGINS`, `ADMIN_PASSWORD`, `ADMIN_TOKEN`.

### API surface (see `contracts.md` for full spec)
- `POST /api/contact` — submit inquiry (public).
- `POST /api/admin/login` — exchange password for token.
- `GET /api/admin/inquiries` — list w/ `page`, `limit`, `status`, `search`.
- `GET/PATCH/DELETE /api/admin/inquiries/{inquiry_id}` — read/update/delete.
- `GET /api/admin/stats` — inquiry counts by status.
- Inquiry status values: `new` | `read` | `responded`.

## Development Workflow

### Frontend
```bash
cd frontend
yarn install
yarn start      # dev server on :3000
yarn build      # production build
```

### Backend (MongoDB variant)
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --port 8001   # needs MongoDB reachable at MONGO_URL
```

### Backend (MySQL variant)
```bash
cd backend
pip install -r requirements_mysql.txt
python create_tables.py            # create schema
uvicorn server_mysql:app --reload
```

## Testing
- `test_result.md` is a **structured log / communication channel** used by the
  Emergent main and testing agents. It has a protected header block ("DO NOT
  EDIT OR REMOVE THIS SECTION"). If you add tasks or test results, follow the
  YAML structure defined at the top of that file and preserve the protocol
  block.
- Backend testing deps (`pytest`, `black`, `isort`, `flake8`, `mypy`) are in
  `requirements.txt`. Frontend tests run via `yarn test` (CRA/react-scripts).
- There is no substantial automated test suite yet; `tests/` is a stub.

## Conventions & Guardrails
- **Secrets:** `.env` files are gitignored and contain credentials. Do not
  commit secrets. The `ADMIN_PASSWORD`/`ADMIN_TOKEN` currently in `.env` and
  `backend_php/config.php` are demo defaults — do not treat them as secure.
- **Environment-driven URLs:** frontend uses `REACT_APP_BACKEND_URL`; never
  hardcode hosts.
- **Keep the `/api` prefix** on all backend routes.
- **Bilingual content:** user-facing text and some docs are in Turkish
  (WordPress theme docs, site copy). Match the existing language of the file
  you're editing.
- **Package managers:** frontend = Yarn; backend = pip.
- Choose the correct stack (React/FastAPI vs PHP vs WordPress) before editing
  and stay within it.

## Git Workflow
- Active development branch for this work: `claude/claude-md-docs-gbh8bb`.
- Default branch: `main`.
- Commit with clear messages; push with `git push -u origin <branch>`.
- Do **not** open a pull request unless explicitly asked.
- Note: the history contains many `auto-commit ...` / "Auto-generated changes"
  commits from the Emergent platform — these are expected.
