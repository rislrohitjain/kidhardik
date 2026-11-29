# 🌈 KidHardik Activity — 3D Coloring & Learning World

An interactive, kid-friendly 3D coloring, drawing, and smiling learning web app designed for **4-year-olds** across **Mobile, Tablet, Desktop, and TV screens**.

## Architecture & Ports
- **Port 5006 (`frontend`)**: Angular 21 + Three.js 3D Coloring & Learning SPA
- **Port 5007 (`backend`)**: Python 3.12 (`uv` + `.venv`) + FastAPI REST API + PostgreSQL (`kidhardik`, with automatic SQLite fallback) + Ollama (`llama3.2:3b`) AI Buddy
- **Port 5008 (`showcase`)**: TV Wall & Parent Progress Gallery

## Features
- **Kid Profile Entry**: Enter child's name, pick a 3D buddy avatar (`🦁`, `🐼`, `🐰`, `🦕`, `🦄`), age, and favorite color.
- **Tap-to-Fill Coloring Book + Freehand & Tracing Draw + 3D Color Toys (Three.js)**:
  - Tap regions to fill colors on Smiling Sun, Apple, Rocket, House, Butterfly, Kitty
  - Trace `A-Z`, `अ-आ`, `1-3`, stars & hearts with crayon or rainbow brush
  - Spin, tap & color interactive 3D Rocket, Apple, Buddy Robot, House & Shapes
- **10 Learning Subjects + Smiling Quiz Games**:
  - English ABC, Hindi (हिन्दी अ-ह), Maths & Shapes, Drawing & 3D Colors, Fruits, Vegetables, Interactive Body Parts, 12 Months & 7 Days, Animals & Birds, Colors & Rainbow
- **All-Screen Responsive & TV Ready**: Mobile bottom dock, tablet/desktop studio layout, and 4K/TV Mode with arrow-key focus highlights.

## Run with Docker (Ports 5006, 5007, 5008)
```bash
docker compose up --build -d
```
- Kids App: http://localhost:5006
- FastAPI Docs: http://localhost:5007/docs
- TV Wall & Parent Hub: http://localhost:5008

## Run Locally with `uv` + Angular
```powershell
.\start-local.ps1
```
Or manually:
1. Backend (port 5007): `cd backend && uv run uvicorn app.main:app --host 0.0.0.0 --port 5007`
2. TV Showcase (port 5008): `cd backend && uv run uvicorn app.showcase:app --host 0.0.0.0 --port 5008`
3. Frontend (port 5006): `cd frontend && npx ng serve --host 0.0.0.0 --port 5006 --proxy-config proxy.conf.json`
