# GeoVend — Phase 1 Setup Guide

This covers everything needed to get Phase 1 (Foundation & Project Setup) running
on your machine: React frontend, Spring Boot backend, FastAPI AI service, and
PostgreSQL/PostGIS, all wired together with a working health-check chain.

## 0. Prerequisites

Install these before anything else:

| Tool | Version | Check with |
|---|---|---|
| Node.js | 20+ (22 recommended) | `node -v` |
| npm | 10+ | `npm -v` |
| Java (JDK) | 21 | `java -version` |
| Maven | 3.9+ | `mvn -v` |
| Python | 3.12 | `python3 --version` |
| PostgreSQL | 16 | `psql --version` |
| PostGIS extension | 3.4 | bundled with postgis package |
| Git | any recent | `git --version` |
| Docker (optional) | latest | `docker --version` |

If you'd rather skip installing Postgres/Java/Python locally, use the
Docker Compose path in Section 5 instead — it only requires Docker.

## 1. Get the code into Git

```bash
cd GeoVend
git init
git add .
git commit -m "Phase 1: project foundation"
git branch -M main
git checkout -b develop
git remote add origin <your-empty-github-repo-url>
git push -u origin main
git push -u origin develop
```

Create the long-lived branches from Step 7 of the plan:

```bash
git checkout -b frontend develop
git checkout -b backend develop
git checkout -b ai develop
git checkout -b database develop
git checkout develop
```

Feature branches are cut from `develop` as needed, e.g. `feature/login`.

## 2. Database (PostgreSQL + PostGIS)

### Option A — local install
```bash
# macOS (Homebrew)
brew install postgresql@16 postgis
brew services start postgresql@16

# Ubuntu/Debian
sudo apt install postgresql-16 postgresql-16-postgis-3
sudo systemctl start postgresql
```

Create the database and user:
```bash
psql postgres
CREATE DATABASE geovend;
CREATE USER geovend_user WITH ENCRYPTED PASSWORD 'geovend_pass';
GRANT ALL PRIVILEGES ON DATABASE geovend TO geovend_user;
\q
```

Load the schema:
```bash
psql -U geovend_user -d geovend -f database/schema.sql
psql -U geovend_user -d geovend -f database/seed.sql
```

### Option B — Docker only for Postgres
```bash
docker run --name geovend-postgres -e POSTGRES_DB=geovend \
  -e POSTGRES_USER=geovend_user -e POSTGRES_PASSWORD=geovend_pass \
  -p 5432:5432 -v $(pwd)/database/schema.sql:/docker-entrypoint-initdb.d/1-schema.sql \
  -v $(pwd)/database/seed.sql:/docker-entrypoint-initdb.d/2-seed.sql \
  -d postgis/postgis:16-3.4
```

## 3. Backend (Spring Boot)

```bash
cd backend
cp .env.example .env   # then edit values if needed
mvn clean install
mvn spring-boot:run
```

Verify: open http://localhost:8080/api/health — you should see
`{"service":"geovend-backend","status":"UP","database":"UP",...}`.

If `database` shows `DOWN`, double-check Postgres is running and the
credentials in `application.yml` / `.env` match what you created in Step 2.

## 4. AI Service (FastAPI)

```bash
cd ai-service
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # add your OpenAI/Gemini key later; not required for Phase 1 health check
uvicorn main:app --reload --port 8000
```

Verify: open http://localhost:8000/health — same shape of response as the
backend's health check, confirming FastAPI can also reach PostgreSQL.

Swagger docs are auto-generated at http://localhost:8000/docs.

## 5. Frontend (React + Vite)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173 — the home page calls both `/api/health` (backend)
and `/health` (AI service, proxied under `/ai` in dev) and shows a green
"ok" pill for each once everything above is running.

## 6. All-in-one with Docker Compose (alternative to Sections 2–5)

Once Docker is installed, from the project root:

```bash
docker compose up --build
```

This builds and starts Postgres+PostGIS, the backend, the AI service, and
the frontend together, wired with the hostnames/ports docker-compose.yml
already defines. Frontend will be at http://localhost:5173.

## 7. Phase 1 checklist — how to confirm each item

- [x] **GitHub repo created** — done in Section 1.
- [x] **Frontend initialized** — `npm run dev` serves without errors.
- [x] **Backend initialized** — `mvn spring-boot:run` starts on port 8080.
- [x] **AI service initialized** — `uvicorn` starts on port 8000.
- [x] **PostgreSQL + PostGIS installed** — `psql -c "SELECT postgis_version();"` returns a version.
- [x] **Environment variables configured** — `.env` files copied from `.env.example` in each service.
- [x] **Folder structure created** — matches Steps 2–6 of the plan exactly.
- [x] **Frontend ↔ backend connected** — Home page's first status pill turns green.
- [x] **Backend ↔ database connected** — `/api/health` reports `"database":"UP"`.
- [x] **Backend ↔ AI service reachable** — both services independently confirm DB connectivity; a direct backend→AI call is added when the first real AI feature is built in a later phase.
- [x] **All services tested together** — run Sections 3, 4, 5 concurrently (three terminals) or `docker compose up`.

## 8. Common issues

| Symptom | Likely cause | Fix |
|---|---|---|
| Backend health check shows `database: DOWN` | Postgres not running or wrong credentials | Confirm `pg_isready`, check `.env` matches DB user/pass |
| CORS error in browser console | Frontend origin not in `CorsConfig.java` | Confirm you're using `localhost:5173`, not `127.0.0.1:5173` |
| `mvn: command not found` | Maven not installed | Install Maven or use the Docker Compose path |
| `ModuleNotFoundError` in FastAPI | Virtualenv not activated or deps not installed | `source venv/bin/activate && pip install -r requirements.txt` |
| Port already in use | Another process on 5173/8080/8000/5432 | `lsof -i :PORT` then kill it, or change the port in config |

## 9. What's intentionally NOT in Phase 1

Per the plan, these are deferred to later phases and are not wired up yet:
- Real user authentication (JWT scaffolding exists in the backend, but Spring
  Security currently permits all requests — Phase 2 tightens this).
- Any actual AI logic (chat, recommendations, embeddings) — only `/health` is implemented per AI module.
- Google Maps / Mapbox integration — the frontend `.env.example` has a placeholder key slot ready for Phase 2+.
- Docker is provided but optional; local installs are the default path above.
