import React, { useEffect, useState } from "react";
import { getHealth, getSummary, getTimeseries, getTop, getAlerts } from "./api";
import KpiCards from "./components/KpiCards";
import RequestsLineChart from "./components/RequestsLineChart";
import ErrorsBarChart from "./components/ErrorsBarChart";
import TopTable from "./components/TopTable";
import AlertsPanel from "./components/AlertsPanel";

export default function App() {
  const [health, setHealth] = useState(null);
  const [summary, setSummary] = useState(null);
  const [series, setSeries] = useState([]);
  const [top, setTop] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [range, setRange] = useState("24h");

  useEffect(() => {
    (async () => {
      setHealth(await getHealth());
      setSummary(await getSummary());
      setSeries(await getTimeseries(range));
      setTop(await getTop());
      setAlerts(await getAlerts());
    })();
  }, [range]);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, maxWidth: 1100, margin: "0 auto" }}>
      <h1>Cloud-Deployed REST API + React Dashboard</h1>
      <p>API health: <b>{health?.status || "loading..."}</b></p>

      <KpiCards summary={summary} />

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 16 }}>
        <h3 style={{ margin: 0 }}>Traffic</h3>
        <label>
          Range:&nbsp;
          <select value={range} onChange={(e) => setRange(e.target.value)}>
            <option value="1h">1h</option>
            <option value="6h">6h</option>
            <option value="24h">24h</option>
            <option value="7d">7d</option>
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 12 }}>
        <RequestsLineChart data={series} />
        <ErrorsBarChart data={series} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: 16, marginTop: 16 }}>
        <TopTable top={top} />
        <AlertsPanel alerts={alerts} />
      </div>
    </div>
  );
}
