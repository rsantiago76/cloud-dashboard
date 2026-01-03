export default function KpiCards({ summary }) {
  const items = [
    { label: "Users", value: summary?.users },
    { label: "Requests", value: summary?.requests },
    { label: "Errors", value: summary?.errors },
    { label: "Avg Latency (ms)", value: summary?.latency_avg_ms },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
      {items.map((x) => (
        <div key={x.label} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>{x.label}</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{x.value ?? "…"}</div>
        </div>
      ))}
    </div>
  );
}
