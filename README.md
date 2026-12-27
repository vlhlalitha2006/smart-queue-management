# SmartQueue

Queue management and appointment booking. React + FastAPI + PostgreSQL.
Design notes: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Requirements
Node 20.19+ or 22.12+, Python 3.11+

## Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate      # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload  # http://localhost:8000/docs
pytest
```

## Frontend (second terminal)
```bash
cd frontend
npm install
npm run dev                    # http://localhost:5173
```

## Workflow
Branch from `develop` as `feature/<name>`, then open a pull request. Never commit `.env`.
