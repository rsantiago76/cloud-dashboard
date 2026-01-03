export default function TopTable({ top }) {
  const routes = top?.routes || [];
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Top Routes</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">Route</th>
            <th align="right">Count</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((r) => (
            <tr key={r.name}>
              <td style={{ padding: "6px 0" }}>{r.name}</td>
              <td style={{ padding: "6px 0" }} align="right">{r.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
