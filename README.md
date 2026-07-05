# GeoVend

AI-first vendor discovery & navigation platform.

**Architecture**

```
                React Frontend
                       │
                       ▼
              Spring Boot Backend
                │             │
                ▼             ▼
        PostgreSQL       FastAPI AI Service
            │                 │
            └─────────────────┘
                 Shared Data
```

- **React** — user interface (Vite, Tailwind, React Router, TanStack Query, Zustand, Framer Motion)
- **Spring Boot** — auth, business logic, vendors, reviews, core APIs
- **FastAPI** — recommendations, conversation, memory, intelligent reasoning
- **PostgreSQL/PostGIS** — application + geospatial data

## Quick start

See [docs/PHASE1_SETUP.md](docs/PHASE1_SETUP.md) for full setup instructions,
prerequisites, environment variables, and troubleshooting.

TL;DR with Docker:
```bash
docker compose up --build
```
Then open http://localhost:5173.

## Project structure

```
GeoVend/
├── frontend/       React + Vite app
├── backend/        Spring Boot API
├── ai-service/     FastAPI AI microservice
├── database/       schema.sql, seed.sql, migrations/
├── docs/           setup guides, architecture notes
├── assets/         shared design assets
└── docker-compose.yml
```

## Status: Phase 1 — Foundation & Project Setup

Current milestone establishes the scaffolding and a working health-check
chain across all four layers. See docs/PHASE1_SETUP.md for the checklist.
