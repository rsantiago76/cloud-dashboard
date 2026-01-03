# ☁️ Cloud-Deployed REST API + React Dashboard

A full-stack portfolio project featuring a Dockerized Python REST API and a React dashboard that visualizes operational metrics (requests, errors, latency) with charts and tables.

## ✅ Features

### API Endpoints
- `GET /health` → service status
- `GET /metrics/summary` → totals (users, requests, errors, latency avg)
- `GET /metrics/timeseries?range=24h` → timeseries data for charts (`1h|6h|24h|7d`)
- `GET /metrics/top` → top routes, users, error codes
- `GET /alerts` → simulated alerts

### Dashboard
- KPI overview cards
- Line chart (requests over time)
- Bar chart (errors over time)
- Top routes table
- Alerts panel

## 🚀 Live Demo

- Frontend: https://cloud-dashboard-ui.onrender.com/
- Backend/API: https://cloud-dashboard-v4r3.onrender.com
- API Docs: https://cloud-dashboard-v4r3.onrender.com/docs


## ☁️ Render Deployment (recommended order)
1) Deploy **API** as a **Web Service (Docker)** using:
- Build Context: `backend`
- Dockerfile: `backend/Dockerfile`
- Health Check: `/health`

2) Deploy **UI** as a **Static Site** using:
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Env Var: `VITE_API_BASE_URL=https://<your-api>.onrender.com`

## 🔧 Tech Stack
- Backend: FastAPI + Uvicorn
- Frontend: React + Vite + Recharts
- Deploy: Render (Web Service + Static Site)
