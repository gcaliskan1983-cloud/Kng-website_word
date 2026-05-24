# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

K&G Visual Merchandising website (`kng.com.tr`) — a Turkish visual merchandising company. The repo contains **three separate deployment implementations**:

1. **`frontend/` + `backend/`** — React + FastAPI + MongoDB (primary development target, used in Emergent Agent preview environment)
2. **`backend_php/`** — PHP + MySQL flat-file API (alternative for Plesk shared hosting without Python)
3. **`wordpress_theme/` + `wordpress_theme_v2/`** — Full WordPress theme with built-in contact form via AJAX and a custom `project` post type (alternative for WordPress deployments)

Only one implementation is deployed at a time; the WordPress and PHP backends are alternatives to the React+FastAPI stack.

## Development Commands

### Frontend (React)
```bash
cd frontend
yarn install       # install dependencies
yarn start         # start dev server (uses craco)
yarn build         # production build
yarn test          # run tests
```

### Backend (FastAPI + MongoDB)
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

### Backend (FastAPI + MySQL — alternative)
```bash
cd backend
pip install -r requirements_mysql.txt
uvicorn server_mysql:app --reload --host 0.0.0.0 --port 8001
```

### Linting (backend)
```bash
cd backend
black .       # auto-format Python
isort .       # sort imports
flake8 .      # lint
mypy .        # type check
```

## Architecture: React + FastAPI + MongoDB

### Frontend (`frontend/src/`)

**Routing** is declared in `App.js`:
- `/` → `HomePage` (single-page scroll with all sections)
- `/projects` and `/references` → `ProjectsPage`
- `/project/:projectId` → `ProjectDetailPage`
- `/admin/login` → `AdminLogin`
- `/admin/dashboard` → `AdminDashboard`

**Component layout** of `HomePage`:
`Header → HeroSection → IntroSection → CategoryShowcase → PortfolioSection → ServicesSection → ProductionDetails → TechnicalCapabilities → VideoShowcase → ProjectsGallery → VFBProject → BrandsSection → MeetingCube → ContactSection → Footer`

**Project data is static**, stored in:
- `src/data/projectsData.js` — all projects organised by category (`retail`, `hotel`, `commercial`, etc.) with image URLs pointing to `customer-assets.emergentagent.com`
- `src/data/projectDetailsData.js` — extended per-project detail data

**UI components** in `src/components/ui/` are shadcn/ui primitives built on Radix UI. Do not edit these manually; add new ones via the shadcn CLI convention or by copying the shadcn pattern.

**Path alias**: `@` resolves to `src/` (configured in `craco.config.js`).

**API URL pattern**: every component that calls the backend uses:
```js
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || window.location.origin;
const API = `${BACKEND_URL}/api`;
```
Set `REACT_APP_BACKEND_URL` in `frontend/.env` for local development.

**Admin authentication** (`src/contexts/AdminAuthContext.jsx`): simple Bearer-token auth. Token is stored in `localStorage` under key `admin_token`. The token value is compared server-side against the `ADMIN_TOKEN` env var (default `kng_admin_token_2025_secure`). Admin password is `kng2025` (from `ADMIN_PASSWORD` env var).

**Styling**: Tailwind CSS v3 with CSS variable–based theming (HSL values defined in `src/index.css`). `tailwindcss-animate` is used for accordion/transition animations. Brand primary colour is `#00d4aa`.

### Backend (`backend/`)

**Entry point**: `server.py` — initialises FastAPI, connects to MongoDB via Motor, and mounts all routes under the `/api` prefix.

**Route injection pattern**: the `db` object is passed to route modules via a `set_db(db)` call rather than dependency injection:
```python
# server.py
contact.set_db(db)
```
This is the existing convention; follow it when adding new route modules.

**Models** (`models.py`): Pydantic v2 models. `ContactInquiry` is the stored document; `ContactInquiryCreate` is the input model (email validated with `EmailStr`).

**MongoDB collection**: `contact_inquiries` — fields include `inquiry_id` (UUID string), `status` (`new|read|responded`), `notes`, timestamps, `ip_address`, `user_agent`.

**Admin endpoints** (`/api/admin/*`) require `Authorization: Bearer <ADMIN_TOKEN>` header. The `/api/admin/login` endpoint receives the password as a raw string body (not JSON object).

**MySQL alternative** (`server_mysql.py`, `database_mysql.py`, `models_mysql.py`, `routes/contact_mysql.py`): uses SQLAlchemy ORM instead of Motor. Tables are auto-created via `Base.metadata.create_all`. Switch to this server when deploying to a MySQL host.

### PHP Backend (`backend_php/`)

Flat-file PHP API under `backend_php/api/`:
- `contact.php` — handles `POST /api/contact`
- `index.php` — router for admin endpoints
- `status.php` — health check
- `.htaccess` — URL rewriting

All PHP files include `config.php` at the top. Database credentials are set as constants in `config.php` — update `DB_PASS` before deployment.

SQL schema is in `backend_php/database.sql`; run it in phpMyAdmin to initialise the `contact_inquiries` and `status_checks` tables.

### WordPress Themes (`wordpress_theme_v2/`)

`functions.php` registers:
- Custom post type `project` (slug: `projects`)
- Taxonomy `project_category`
- AJAX contact form handler (`wp_ajax_kng_contact_form` / `wp_ajax_nopriv_kng_contact_form`)
- Admin menu page to view contact submissions
- Database table `wp_contact_inquiries` (created on theme activation)

Template files: `page-home.php` (homepage), `archive-project.php` (project listing), `single-project.php` (single project). Custom fields per project: `project_location`, `project_year`, `project_gallery` (comma-separated image IDs).

## Testing Protocol

`test_result.md` is the communication file between the main agent and the testing sub-agent. Before calling a testing agent, update `test_result.md` with implementation details, set `needs_retesting: true` for changed tasks, and add a message to `agent_communication`. The testing agent logs results back into the same file.

## Environment Variables

**Frontend** (`frontend/.env`):
```
REACT_APP_BACKEND_URL=https://<preview-url>
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false
```

**Backend** (`backend/.env`):
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=test_database
CORS_ORIGINS=*
ADMIN_PASSWORD=kng2025
ADMIN_TOKEN=kng_admin_token_2025_secure
```
