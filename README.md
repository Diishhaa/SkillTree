# 🌳 SkillTree: Gamified Adaptive Learning Base

A high-quality, extensible starter architecture for building adaptive learning platforms. Built with **FastAPI** and **React**, featuring a **Bayesian Knowledge Tracing (BKT)** engine.

## 🚀 Quick Start

### 1. Backend Setup (Python 3.8+)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 2. Frontend Setup (Node.js 16+)
```bash
cd frontend
npm install
npm run dev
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

### Visualization
The backend includes a `viz_service.py` using **Matplotlib** to generate progress trends, which can be easily integrated into the dashboard.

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
frontend/
  src/
    components/ # Reusable UI
    App.jsx     # Main Logic & Routing
    index.css   # Pixel-art Design System
```

---
Built for Hackathons. Fast, Clean, Modular.
