import React, { useState } from 'react';

const designers = [
  {
    id: 1,
    name: 'Ritu Kumar',
    location: 'New Delhi, India',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1517817748490-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Sarees', 'Dupattas', 'Block Printing'],
    rating: 4.8,
    bio: 'Pioneer in reviving traditional crafts with a contemporary lens. Focused on ethical sourcing and artisan empowerment.',
    achievements: ['National Handloom Award', 'Exhibited at Lakmé Fashion Week'],
    collections: [
      { name: 'Gul', year: 2023 },
      { name: 'Zari Dreams', year: 2022 },
    ],
    works: [
      { id: 'rk1', name: 'Banarasi Silk Saree', price: '₹12,000', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80' },
      { id: 'rk2', name: 'Phulkari Dupatta', price: '₹7,200', image: 'https://images.unsplash.com/photo-1520975851541-4a47a4b1cd13?auto=format&fit=crop&w=800&q=80' },
      { id: 'rk3', name: 'Block Print Kurta', price: '₹3,800', image: 'https://images.unsplash.com/photo-1520975900460-1f8f1405c6b6?auto=format&fit=crop&w=800&q=80' },
      { id: 'rk4', name: 'Kalamkari Dupatta', price: '₹6,800', image: 'https://images.unsplash.com/photo-1520975919530-6b6b0fda9ac1?auto=format&fit=crop&w=800&q=80' },
    ],
  },
  {
    id: 2,
    name: 'Sabyasachi Mukherjee',
    location: 'Kolkata, India',
    avatar: 'https://images.unsplash.com/photo-1545996124-0501ebae84d0?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Banarasi', 'Kanchipuram', 'Embroidery'],
    rating: 4.9,
    bio: 'Celebrated for opulent textiles and meticulous craftsmanship, blending heritage with luxury aesthetics.',
    achievements: ['Vogue India Designer of the Year'],
    collections: [
      { name: 'Heritage', year: 2024 },
      { name: 'Royal Looms', year: 2022 },
    ],
    works: [
      { id: 'sm1', name: 'Kanchipuram Saree', price: '₹18,000', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80' },
      { id: 'sm2', name: 'Paithani Saree', price: '₹22,000', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80' },
      { id: 'sm3', name: 'Banarasi Brocade', price: '₹19,500', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80' },
    ],
  },
  {
    id: 3,
    name: 'Anita Dongre',
    location: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1520975919530-6b6b0fda9ac1?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Sustainable Weaves', 'Kalamkari'],
    rating: 4.7,
    bio: 'Advocate of sustainability and women empowerment through craft clusters and conscious fashion.',
    achievements: ['UN Sustainable Fashion Advocate'],
    collections: [
      { name: 'Aaranya', year: 2023 },
      { name: 'Prakriti', year: 2021 },
    ],
    works: [
      { id: 'ad1', name: 'Kalamkari Stole', price: '₹4,500', image: 'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=800&q=80' },
      { id: 'ad2', name: 'Organic Cotton Kurta', price: '₹3,200', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80' },
    ],
  },
  {
    id: 4,
    name: 'Manish Malhotra',
    location: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1520975922284-9f9a927b6bda?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Pashmina', 'Zari Work'],
    rating: 4.6,
    bio: 'Known for luxurious detailing and cinematic opulence while supporting traditional loom clusters.',
    achievements: ['IIFA Costume Honor'],
    collections: [
      { name: 'Noor', year: 2022 },
      { name: 'Zeenat', year: 2020 },
    ],
    works: [
      { id: 'mm1', name: 'Pashmina Shawl', price: '₹9,500', image: 'https://images.unsplash.com/photo-1520975922284-9f9a927b6bda?auto=format&fit=crop&w=800&q=80' },
      { id: 'mm2', name: 'Zari Work Saree', price: '₹15,800', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80' },
    ],
  },
  {
    id: 5,
    name: 'Tarun Tahiliani',
    location: 'New Delhi, India',
    avatar: 'https://images.unsplash.com/photo-1558222218-b7b54eede3d7?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Ikat', 'Kurtas'],
    rating: 4.5,
    bio: 'Blends Indian textile heritage with modern silhouettes and precision tailoring.',
    achievements: ['GQ Designer of the Year'],
    collections: [
      { name: 'Vastra', year: 2023 },
      { name: 'Kriti', year: 2021 },
    ],
    works: [
      { id: 'tt1', name: 'Ikat Kurta', price: '₹4,200', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80' },
      { id: 'tt2', name: 'Block Ikat Saree', price: '₹10,800', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80' },
    ],
  },
  {
    id: 6,
    name: 'Neeta Lulla',
    location: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1541534401786-2077eed87a72?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1520975851541-4a47a4b1cd13?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Phulkari', 'Heritage Embroidery'],
    rating: 4.6,
    bio: 'Veteran designer creating timeless bridal and festive collections with handcrafted details.',
    achievements: ['National Film Award (Costume)'],
    collections: [
      { name: 'Phool', year: 2022 },
      { name: 'Sunehri', year: 2019 },
    ],
    works: [
      { id: 'nl1', name: 'Phulkari Dupatta', price: '₹7,200', image: 'https://images.unsplash.com/photo-1520975851541-4a47a4b1cd13?auto=format&fit=crop&w=800&q=80' },
      { id: 'nl2', name: 'Mirror Work Shawl', price: '₹8,100', image: 'https://images.unsplash.com/photo-1611838664099-0b3d3b2ad1c9?auto=format&fit=crop&w=800&q=80' },
    ],
  },
  {
    id: 7,
    name: 'Payal Khandwala',
    location: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Ajrakh', 'Minimalist Silhouettes'],
    rating: 4.4,
    bio: 'Known for bold colors and minimalist silhouettes crafted with traditional printing techniques.',
    achievements: ['Elle Style Award'],
    collections: [
      { name: 'Neel', year: 2022 },
      { name: 'Rang', year: 2020 },
    ],
    works: [
      { id: 'pk1', name: 'Ajrakh Stole', price: '₹2,900', image: 'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=800&q=80' },
      { id: 'pk2', name: 'Minimalist Kurta', price: '₹3,600', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80' },
    ],
  },
  {
    id: 8,
    name: 'Rohit Bal',
    location: 'New Delhi, India',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    cover: 'https://images.unsplash.com/photo-1520975851718-c7cfd256b5c5?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Chanderi', 'Contemporary'],
    rating: 4.5,
    bio: 'Combines artistic flair with textile innovation, celebrating Indian craft narratives.',
    achievements: ['Dries van Noten Collaboration'],
    collections: [
      { name: 'Yatra', year: 2021 },
      { name: 'Indra', year: 2019 },
    ],
    works: [
      { id: 'rb1', name: 'Chanderi Saree', price: '₹14,500', image: 'https://images.unsplash.com/photo-1520975851718-c7cfd256b5c5?auto=format&fit=crop&w=800&q=80' },
      { id: 'rb2', name: 'Contemporary Stole', price: '₹3,200', image: 'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=800&q=80' },
    ],
  },
];

function DesignerCard({ d, onClick }) {
  return (
    <div
      onClick={() => onClick(d)}
      style={{
        background: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 8px 22px rgba(0,0,0,0.08)',
        cursor: 'pointer',
        transition: 'transform .15s ease',
      }}
    >
      <div style={{ height: 140, overflow: 'hidden' }}>
        <img src={d.cover} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ display: 'flex', gap: 12, padding: 14, alignItems: 'center' }}>
        <img src={d.avatar} alt={d.name} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800 }}>{d.name}</div>
          <div style={{ color: '#666', fontSize: 13 }}>{d.location}</div>
          <div style={{ color: '#444', marginTop: 6, fontSize: 13 }}>{d.specialties.slice(0, 2).join(' • ')}</div>
        </div>
        <div style={{ fontWeight: 700 }}>★ {d.rating}</div>
      </div>
    </div>
  );
}

function WorkCard({ item, onClick }) {
  return (
    <div
      onClick={() => onClick && onClick(item)}
      style={{
        border: '1px solid #eee',
        borderRadius: 12,
        padding: 12,
        width: '100%',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        background: '#fff',
        cursor: 'pointer',
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 10 }}
      />
      <div style={{ paddingTop: 10 }}>
        <div style={{ fontWeight: 700 }}>{item.name}</div>
        <div style={{ marginTop: 6, fontWeight: 700, color: '#111' }}>{item.price}</div>
      </div>
    </div>
  );
}

function WorkDetailsModal({ work, onClose }) {
  if (!work) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 1100,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(920px, 95vw)',
          background: '#fff',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px', minWidth: 300 }}>
            <img src={work.image} alt={work.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: '1 1 380px', minWidth: 300, padding: 24 }}>
            <h2 style={{ marginTop: 0 }}>{work.name}</h2>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 12 }}>{work.price}</div>
            <p style={{ color: '#444' }}>A handcrafted piece showcasing exquisite detailing and timeless appeal.</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <button style={{ padding: '10px 14px', borderRadius: 10, border: 'none', background: '#4f46e5', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Add to Cart</button>
              <button onClick={onClose} style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DesignerDetailsModal({ designer, onClose, onSelectWork }) {
  if (!designer) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(980px, 95vw)',
          maxHeight: '90vh',
          background: '#fff',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.25)'
        }}
      >
        <div style={{ height: 200, overflow: 'hidden' }}>
          <img src={designer.cover} alt={designer.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ display: 'flex', gap: 16, padding: 16, alignItems: 'flex-start' }}>
          <img src={designer.avatar} alt={designer.name} style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', border: '3px solid #fff', marginTop: -48, boxShadow: '0 6px 16px rgba(0,0,0,0.12)' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <h2 style={{ margin: 0 }}>{designer.name}</h2>
                <div style={{ color: '#666' }}>{designer.location}</div>
              </div>
              <div style={{ fontWeight: 800 }}>★ {designer.rating}</div>
            </div>
          </div>
          <button onClick={onClose} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Close</button>
        </div>
        <div style={{ padding: 16, paddingTop: 0, overflow: 'auto', maxHeight: 'calc(90vh - 280px)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16 }}>
            <div>
              <h3 style={{ marginTop: 0 }}>About</h3>
              <p style={{ color: '#444', lineHeight: 1.7 }}>{designer.bio}</p>

              <h3>Collections</h3>
              <ul style={{ marginTop: 6 }}>
                {designer.collections.map((c) => (
                  <li key={c.name + c.year} style={{ marginBottom: 6 }}>
                    <strong>{c.name}</strong> — {c.year}
                  </li>
                ))}
              </ul>

              <h3>Achievements</h3>
              <ul style={{ marginTop: 6 }}>
                {designer.achievements.map((a) => (
                  <li key={a} style={{ marginBottom: 6 }}>{a}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{ marginTop: 0 }}>Specialties</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {designer.specialties.map((s) => (
                  <span key={s} style={{ padding: '6px 10px', borderRadius: 999, background: '#eef2ff', border: '1px solid #e5e7eb' }}>{s}</span>
                ))}
              </div>
              <div style={{ height: 12 }} />
              <h3>Contact</h3>
              <div style={{ lineHeight: 1.9, color: '#444' }}>
                <div>Email: contact@designer.example</div>
                <div>Instagram: @handloom.designer</div>
                <div>Location: {designer.location}</div>
              </div>
              <div style={{ height: 12 }} />
              <button style={{ padding: '10px 14px', borderRadius: 10, border: 'none', background: '#4f46e5', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>View Storefront</button>
            </div>
          </div>

          <div style={{ height: 12 }} />
          <h3>Works</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
            {designer.works?.map((w) => (
              <WorkCard key={w.id} item={w} onClick={onSelectWork} />
            ))}
            {!designer.works || designer.works.length === 0 ? (
              <div style={{ color: '#666' }}>No works to display.</div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Designers() {
  const [selected, setSelected] = useState(null);
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '24px 0 8px' }}>Handloom Designers</h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 16,
          padding: '0 16px 24px',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        {designers.map((d) => (
          <DesignerCard key={d.id} d={d} onClick={setSelected} />
        ))}
      </div>

      <DesignerDetailsModal designer={selected} onClose={() => setSelected(null)} onSelectWork={setSelectedWork} />
      <WorkDetailsModal work={selectedWork} onClose={() => setSelectedWork(null)} />
    </div>
  );
}
