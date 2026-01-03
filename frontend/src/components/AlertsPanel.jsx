export default function AlertsPanel({ alerts }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Alerts</h3>
      <div style={{ display: "grid", gap: 10 }}>
        {(alerts || []).map((a) => (
          <div key={a.id} style={{ border: "1px solid #eee", borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 12, opacity: 0.7 }}>{a.id} • {a.severity} • {a.ts}</div>
            <div style={{ fontWeight: 700 }}>{a.title}</div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>{a.service}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
