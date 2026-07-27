export default function Home() {
  return (
    <div className="container" style={{ textAlign: "center" }}>
      <h1>🎉 Event Menu</h1>
      <p>Select an action</p>

      <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 15 }}>
        <a href="/add" className="menu-btn">➕ Add Guest</a>
        <a href="/" className="menu-btn">📊 Dashboard</a>
        <a href="/scanner" className="menu-btn">📷 Check-In Scanner</a>
        <a href="/checkout" className="menu-btn">📤 Check-Out Scanner</a>
        <a href="/guests" className="menu-btn">📋 Guest List</a>
      </div>
    </div>
  );
}
