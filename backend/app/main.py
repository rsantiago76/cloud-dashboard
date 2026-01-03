from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from . import data

app = FastAPI(title="Cloud Metrics API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/metrics/summary")
def metrics_summary():
    return data.summary()

@app.get("/metrics/timeseries")
def metrics_timeseries(range: str = Query("24h", pattern="^(1h|6h|24h|7d)$")):
    return data.timeseries(range)

@app.get("/metrics/top")
def metrics_top():
    return data.top()

@app.get("/alerts")
def get_alerts():
    return data.alerts()
