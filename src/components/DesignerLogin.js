import React from "react";

const DesignerLogin = () => {
  return (
    <div style={{
      minHeight: "calc(100vh - 64px)",
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      maxWidth: 1100,
      margin: "0 auto",
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fff",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
      }}>
        <div>
          <h2 style={{ margin: 0 }}>Designer Dashboard</h2>
          <div style={{ color: "#666" }}>Manage your collections and orders</div>
        </div>
        <button style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ddd", background: "#fff", cursor: "pointer" }}>Logout</button>
      </header>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: 16,
      }}>
        {[{
          title: "Active Products", value: 24
        },{
          title: "Pending Orders", value: 5
        },{
          title: "Revenue (mo)", value: "₹1.8L"
        },{
          title: "Low Stock", value: 3
        }].map((card) => (
          <div key={card.title} style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 4px 14px rgba(0,0,0,0.06)" }}>
            <div style={{ color: "#666", marginBottom: 6 }}>{card.title}</div>
            <div style={{ fontWeight: 800, fontSize: 24 }}>{card.value}</div>
          </div>
        ))}
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 4px 14px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginTop: 0 }}>Your Collections</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
            {["Sarees", "Dupattas", "Shawls", "Kurtas"].map((c) => (
              <div key={c} style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
                <div style={{ fontWeight: 700 }}>{c}</div>
                <div style={{ color: "#666", fontSize: 13 }}>12 items</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12 }}>
            <button style={{ padding: "10px 14px", borderRadius: 10, border: "none", background: "#4f46e5", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Add New Product</button>
          </div>
        </div>
        <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 4px 14px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginTop: 0 }}>Recent Orders</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[1,2,3,4].map((o) => (
              <li key={o} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f0f0" }}>
                <span>#ORD00{o} • Banarasi Saree</span>
                <span style={{ color: "#059669", fontWeight: 700 }}>Paid</span>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 12 }}>
            <button style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ddd", background: "#fff", cursor: "pointer" }}>View All</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DesignerLogin;
