from __future__ import annotations
from datetime import datetime, timedelta, timezone
import random

def summary():
    return {
        "users": 1284,
        "requests": 92543,
        "errors": 734,
        "latency_avg_ms": 142.6,
    }

def timeseries(range_str: str = "24h"):
    # Allowed ranges: 1h, 6h, 24h, 7d
    now = datetime.now(timezone.utc)
    if range_str == "1h":
        points = 12
        step = timedelta(minutes=5)
        base = 600
    elif range_str == "6h":
        points = 24
        step = timedelta(minutes=15)
        base = 1200
    elif range_str == "7d":
        points = 28
        step = timedelta(hours=6)
        base = 5000
    else:
        points = 24
        step = timedelta(hours=1)
        base = 3000

    out = []
    t = now - (points - 1) * step
    for i in range(points):
        req = int(base + random.randint(-250, 350) + (120 if i % 6 == 0 else 0))
        err = max(0, int(req * random.uniform(0.004, 0.015)))
        latency = round(random.uniform(95, 210), 1)

        out.append({
            "ts": t.isoformat(),
            "requests": req,
            "errors": err,
            "latency_ms": latency,
        })
        t += step
    return out

def top():
    return {
        "routes": [
            {"name": "GET /metrics/summary", "count": 18234},
            {"name": "GET /metrics/timeseries", "count": 16012},
            {"name": "GET /alerts", "count": 9421},
            {"name": "GET /health", "count": 8210},
        ],
        "users": [
            {"name": "svc-dashboard", "count": 22012},
            {"name": "svc-ingest", "count": 14110},
            {"name": "demo-user", "count": 8353},
        ],
        "error_codes": [
            {"name": "429", "count": 231},
            {"name": "500", "count": 189},
            {"name": "502", "count": 121},
        ],
    }

def alerts():
    return [
        {"id": "ALRT-1003", "severity": "HIGH", "title": "Error rate spike", "service": "api", "ts": "5m ago"},
        {"id": "ALRT-1002", "severity": "MED", "title": "Latency elevated", "service": "api", "ts": "18m ago"},
        {"id": "ALRT-1001", "severity": "LOW", "title": "Deploy completed", "service": "ui", "ts": "2h ago"},
    ]
