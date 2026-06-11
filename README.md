# CareConnect — Doctor Console

Production-structured full-stack doctor dashboard for the CareConnect
home-healthcare chatbot. FastAPI backend + React/TypeScript (Vite) frontend.

## Project structure
```
.
├── docker-compose.yml
├── backend/
│   ├── main.py                  # uvicorn entrypoint
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .env.example
│   ├── test_api.py              # endpoint smoke tests (all passing)
│   └── app/
│       ├── main.py              # application factory
│       ├── config.py            # env-driven settings (pydantic-settings)
│       ├── logging_conf.py
│       ├── schemas.py           # Pydantic models
│       ├── store.py             # thread-safe in-memory store (DB swap point)
│       └── routers/
│           ├── health.py    bookings.py    patients.py    reports.py
│           ├── queue.py     schedule.py    messages.py    profile.py
└── frontend/
    ├── index.html  package.json  vite.config.ts  tsconfig*.json
    ├── Dockerfile  nginx.conf    .env.example
    └── src/
        ├── main.tsx  App.tsx  global.css  types.ts  vite-env.d.ts
        ├── api/client.ts        # typed fetch wrapper
        ├── components/          # Sidebar, Avatar, TriageMeter, Toast
        └── views/               # Queue, Schedule, Patients, Messages, Reports, Settings
```

## Run locally (dev)
```bash
# Terminal 1 — API (http://localhost:8000, docs at /docs)
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Terminal 2 — UI (http://localhost:5173)
cd frontend
npm install
npm run dev
```

## Run with Docker
```bash
docker compose up --build
# UI:  http://localhost:8080
# API: http://localhost:8000/docs
```

## Configuration
- `backend/.env`  — copy from `.env.example` (CORS_ORIGINS, PORT, LOG_LEVEL)
- `frontend/.env` — copy from `.env.example` (VITE_API_BASE)

## Tests & build
```bash
cd backend && python test_api.py     # 18 endpoint assertions
cd frontend && npm run build         # strict tsc + vite production build
```

## API
| Method | Path | Purpose |
|--------|------|---------|
| GET | /api/v1/health | Health check |
| GET | /api/v1/queue?tier= | Triage queue (filter: low/moderate/high) |
| GET | /api/v1/stats | Dashboard stats + pending/unread counts |
| POST | /api/v1/booking/{id}/accept | Accept booking (409 already_accepted) |
| PATCH | /api/v1/booking/{id}/reschedule | Move to open slot (409 slot_not_available) |
| GET | /api/v1/schedule | Day slots + open slot pool |
| POST | /api/v1/schedule/slot?t= | Add an open slot |
| GET | /api/v1/patients?q= | Patient directory search |
| GET | /api/v1/messages | Thread summaries |
| GET | /api/v1/messages/{pid} | Open thread (marks read; 404 if missing) |
| POST | /api/v1/messages/{pid} | Send message |
| GET | /api/v1/reports | Weekly aggregates |
| GET / PUT | /api/v1/profile | Doctor profile + toggles |
| POST | /api/v1/availability | Go available / offline |

## Going to a real database
Storage is in-memory by design (mirrors the original repo). All persistence
lives in `backend/app/store.py` — replace the `Store` class with a
SQLAlchemy/PostgreSQL repository; no router changes needed.
