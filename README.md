# AUTOGEN — Multimodal Automotive Creator
### Project GAI-36 | Group 01D8 | Datagami

A full-stack GenAI application that transforms text descriptions into cinematic
automotive concept visuals + rich design narratives using GPT-4o and DALL-E 3.

---

## Tech Stack
- **Backend**: Python 3.12, FastAPI, OpenAI API, ChromaDB
- **Frontend**: React 18, Vite, Framer Motion, TanStack Query
- **AI**: GPT-4o (text), DALL-E 3 (images), text-embedding-3-small (search)

---

## Quick Start

### Step 1 — Add your API key
Copy the example env file and fill in your key:
```
cd backend
copy .env.example .env
```
Open `.env` and replace `your_openai_api_key_here` with your actual key.

### Step 2 — Start the backend
Open a terminal in VS Code and run:
```
cd backend
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```
Backend runs at: http://localhost:8000
API docs at:     http://localhost:8000/docs

### Step 3 — Start the frontend (new terminal)
```
cd frontend
npm install
npm run dev
```
Frontend runs at: http://localhost:5173

---

## Features
- **Smart Prompt Enhancement** — GPT-4o upgrades your basic idea with professional automotive design vocabulary
- **Concurrent Generation** — Narrative and image generate simultaneously (faster)
- **Live SSE Streaming** — Real-time progress shown on the UI
- **Semantic Search** — ChromaDB + embeddings let you find concepts by meaning
- **Concept Gallery** — All generated concepts saved locally and searchable
- **Flip Cards** — Click any gallery card to see the full design brief

---

## Project Structure
```
automotive-creator/
├── backend/
│   ├── main.py              ← FastAPI entry point
│   ├── config.py            ← Settings
│   ├── requirements.txt     ← Python dependencies
│   ├── .env.example         ← Copy this to .env
│   ├── routers/
│   │   ├── generate.py      ← /api/generate endpoints
│   │   └── concepts.py      ← /api/concepts endpoints
│   ├── services/
│   │   ├── llm_service.py   ← GPT-4o integration
│   │   ├── image_service.py ← DALL-E 3 integration
│   │   └── vector_service.py← ChromaDB integration
│   └── models/
│       └── schemas.py       ← Pydantic data models
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── pages/
        │   ├── Home.jsx       ← Landing page
        │   ├── Generator.jsx  ← Concept creator
        │   └── Gallery.jsx    ← Concept library
        └── components/
            ├── Navbar.jsx
            └── ConceptCard.jsx
```
