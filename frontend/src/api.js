const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function getHealth() {
  const r = await fetch(`${BASE}/health`);
  return r.json();
}
export async function getSummary() {
  const r = await fetch(`${BASE}/metrics/summary`);
  return r.json();
}
export async function getTimeseries(range = "24h") {
  const r = await fetch(`${BASE}/metrics/timeseries?range=${encodeURIComponent(range)}`);
  return r.json();
}
export async function getTop() {
  const r = await fetch(`${BASE}/metrics/top`);
  return r.json();
}
export async function getAlerts() {
  const r = await fetch(`${BASE}/alerts`);
  return r.json();
}
