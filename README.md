AST Afrique - Full-stack starter (React frontend + FastAPI backend + MySQL)
Internationalized (French/English) content populated from PRESENTATION AST AFRIQUE.pdf (French)
English content is a direct translation of the PDF.

Structure
- frontend/    : React (Vite) app with i18n toggler and each page as a separate component
- backend/     : FastAPI app with modular routers and SQLAlchemy for MySQL
- .env.example : environment variables example

Installation (local)
1. Backend
   - Create and populate .env (see backend/.env.example)
   - Create MySQL database:
     CREATE DATABASE ast_afrique CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   - Run:
     cd backend
     python -m venv .venv
     source .venv/bin/activate   # use .venv\Scripts\activate on Windows
     pip install -r requirements.txt
     uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

2. Frontend
   - Replace images in frontend/src/assets/
   - Run:
     cd frontend
     npm install
     npm run dev
   - Open http://localhost:5173/

Notes
- Frontend proxies /api to http://localhost:8000 (vite.config.js).
- Ensure ADMIN_EMAIL and SMTP are configured in backend/.env to receive form emails.
- This package includes bilingual content (FR/EN). The language switch in the header toggles languages and both languages contain the same content (English is a direct translation).



---
### Docker Compose Setup (with MariaDB)

To run the entire stack (MariaDB + Backend + Frontend) with one command:

1. Ensure Docker and docker-compose are installed.
2. From project root, run:
   ```bash
   docker-compose up --build
   ```
3. Access services:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - Database: localhost:3306 (user: astuser / pass: astpass / db: ast_afrique)

The backend is already configured to connect to the `db` service automatically.
