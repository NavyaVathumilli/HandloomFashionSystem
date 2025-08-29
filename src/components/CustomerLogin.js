import React from 'react';

const CustomerLogin = () => {
  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      maxWidth: 1100,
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
          <h2 style={{ margin: 0 }}>Welcome back</h2>
          <div style={{ color: '#666' }}>Browse and manage your orders</div>
        </div>
        <button style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Logout</button>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginTop: 0 }}>Recommended for you</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} style={{ border: '1px solid #eee', borderRadius: 12, padding: 12 }}>
                <div style={{ height: 100, background: '#f5f5f5', borderRadius: 8, marginBottom: 8 }}></div>
                <div style={{ fontWeight: 700 }}>Handloom #{i}</div>
                <div style={{ color: '#666', fontSize: 13 }}>by Designer</div>
                <div style={{ marginTop: 6, fontWeight: 700 }}>₹3,999</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginTop: 0 }}>Your Cart</h3>
          <div style={{ color: '#666' }}>Your cart is empty</div>
          <button style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, border: 'none', background: '#4f46e5', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Go to Handlooms</button>
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginTop: 0 }}>Recent Orders</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {[1,2,3].map((o) => (
              <li key={o} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
                <span>#ORD10{o} • Kanchipuram Saree</span>
                <span style={{ color: '#059669', fontWeight: 700 }}>Delivered</span>
              </li>
            ))}
          </ul>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginTop: 0 }}>Saved Items</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {[1,2].map((s) => (
              <li key={s} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
                <span>Paithani Saree</span>
                <button style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Add to Cart</button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default CustomerLogin;
