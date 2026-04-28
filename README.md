# SkillTree: Gamified Adaptive Learning Base

A high-quality, extensible starter architecture for building adaptive learning platforms. Built with **FastAPI**, **React**, and **PostgreSQL**, featuring a **Bayesian Knowledge Tracing (BKT)** engine.

## Quick Start With Docker

Run the full stack:

```bash
docker compose up --build
```

Open:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API docs: http://localhost:8000/docs
- Postgres: `localhost:5432`

The backend container automatically runs:
1. `alembic upgrade head`
2. `python app/seed.py`
3. `uvicorn app.main:app --host 0.0.0.0 --port 8000`

Useful Docker commands:

```bash
docker compose ps
docker compose logs -f backend
docker compose logs -f frontend
docker compose down
docker compose down -v  # also removes the Postgres volume/data
```

If your system has the older standalone Compose binary, use `docker-compose` instead of `docker compose`.

Troubleshooting:
- If you see `docker: unknown command: docker compose`, install the Docker Compose plugin or use `docker-compose`.
- If you see `failed to connect to the docker API`, start Docker Desktop or the Docker daemon.
- If port `5432`, `8000`, or `5173` is already in use, stop the process using that port or change the port mapping in `docker-compose.yml`.
- Before deploying, replace `JWT_SECRET` in `docker-compose.yml` or your hosting provider environment variables.

## Local Development Without Docker

### 1. Start Postgres

Use Docker for only the database:

```bash
docker compose up -d postgres
```

Or run a local Postgres server and create a database named `skilltree`.

### 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
python app/seed.py
uvicorn app.main:app --reload
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend reads its backend URL from `VITE_API_BASE_URL`. If unset, it defaults to:

```text
http://localhost:8000/api
```

Example:

```bash
VITE_API_BASE_URL=http://localhost:8000/api npm run dev
```

## Environment Variables

Backend:

```text
DATABASE_URL=postgresql+psycopg://skilltree:skilltree@localhost:5432/skilltree
JWT_SECRET=replace-me-with-a-long-random-secret
FRONTEND_ORIGIN=http://localhost:5173
AUTO_CREATE_TABLES=false
```

Frontend:

```text
VITE_API_BASE_URL=http://localhost:8000/api
```

---

## 🧠 System Architecture

### Bayesian Knowledge Tracing (BKT)
Located in `backend/app/engine/bkt.py`. It tracks four parameters for every user-topic pair:
- **p(L0)**: Initial knowledge.
- **p(T)**: Transition probability (learning).
- **p(G)**: Guess probability.
- **p(S)**: Slip probability.

The mastery probability updates dynamically after every quiz submission.

### Skill Tree
Nodes are topics, edges are prerequisites. The system automatically:
- Locks nodes if prerequisites aren't mastered.
- Unlocks nodes once all parents reach the mastery threshold (default: 0.85).

### Video Metadata
Lesson videos are fetched from YouTube. PostgreSQL stores only metadata such as provider, external ID, embed URL, thumbnail URL, duration, and display order. This keeps the database small while still letting the app support multiple videos per topic.

For self-hosted videos later, keep the same metadata table and point rows at S3, Cloudflare R2, Mux, or another video CDN.

---

## 🛠️ Extension Ideas for Your Team

1. **🏆 Leaderboards**: Add a global ranking based on XP and Level.
2. **🧪 Advanced Quizzes**: Support code execution (using a sandbox) or drag-and-drop questions.
3. **📊 Admin Dashboard**: A view to create new topics and questions through the UI.
4. **🎭 Avatars**: Allow users to unlock pixel-art cosmetic items with XP.
5. **📅 Daily Quests**: Trigger specific BKT-weighted topics for daily practice.

---

## 📂 Project Structure
```text
backend/
  app/
    api/        # API Routes
    engine/     # BKT Logic (Core)
    models/     # DB Schemas & Connection
    services/   # Business Logic (Tree, Quiz, Viz)
  alembic/       # Database migrations
frontend/
  src/
    components/ # Reusable UI
    App.jsx     # Main Logic & Routing
    index.css   # Pixel-art Design System
```

---
Built for hackathons, then structured so it can grow into a production-grade learning platform.
