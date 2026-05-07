export default function AdminDashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div style={{ padding: 20, background: "#eee" }}>Products: 0</div>
        <div style={{ padding: 20, background: "#eee" }}>Orders: 0</div>
        <div style={{ padding: 20, background: "#eee" }}>Users: 0</div>
      </div>
    </div>
  );
}