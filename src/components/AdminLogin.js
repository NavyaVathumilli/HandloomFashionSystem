import React from 'react';

const AdminLogin = () => {
  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      maxWidth: 1200,
      margin: '0 auto',
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#fff',
        borderRadius: 16,
        padding: 16,
        boxShadow: '0 6px 16px rgba(0,0,0,0.06)',
      }}>
        <div>
          <h2 style={{ margin: 0 }}>Admin Console</h2>
          <div style={{ color: '#666' }}>Manage users, products, and orders</div>
        </div>
        <button style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Logout</button>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {[{ title: 'Total Users', value: 8421 }, { title: 'Active Products', value: 312 }, { title: 'Orders Today', value: 58 }, { title: 'Refund Requests', value: 4 }].map((c) => (
          <div key={c.title} style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
            <div style={{ color: '#666', marginBottom: 6 }}>{c.title}</div>
            <div style={{ fontWeight: 800, fontSize: 24 }}>{c.value}</div>
          </div>
        ))}
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginTop: 0 }}>User Management</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '8px 6px', borderBottom: '1px solid #eee' }}>User</th>
                <th style={{ textAlign: 'left', padding: '8px 6px', borderBottom: '1px solid #eee' }}>Role</th>
                <th style={{ textAlign: 'left', padding: '8px 6px', borderBottom: '1px solid #eee' }}>Status</th>
                <th style={{ textAlign: 'right', padding: '8px 6px', borderBottom: '1px solid #eee' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Asha Mehta', role: 'Customer', status: 'Active' },
                { name: 'Ritu Kumar', role: 'Designer', status: 'Active' },
                { name: 'Kiran Rao', role: 'Customer', status: 'Disabled' },
              ].map((u) => (
                <tr key={u.name}>
                  <td style={{ padding: '10px 6px', borderBottom: '1px solid #f5f5f5' }}>{u.name}</td>
                  <td style={{ padding: '10px 6px', borderBottom: '1px solid #f5f5f5' }}>{u.role}</td>
                  <td style={{ padding: '10px 6px', borderBottom: '1px solid #f5f5f5' }}>{u.status}</td>
                  <td style={{ padding: '10px 6px', borderBottom: '1px solid #f5f5f5', textAlign: 'right' }}>
                    <button style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer', marginRight: 8 }}>Edit</button>
                    <button style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Disable</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginTop: 0 }}>System Alerts</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {["New designer registration pending approval.", "3 orders delayed in shipping.", "Low stock: 5 items below threshold."].map((a, i) => (
              <li key={i} style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>{a}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default AdminLogin;
