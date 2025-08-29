import React, { useState, useMemo } from 'react';

// Sample data for handlooms with categories
const handlooms = [
  { id: 1,  name: 'Banarasi Silk Saree',   designer: 'Ritu Kumar',            description: 'A beautiful Banarasi silk saree with intricate gold zari work.',     price: '₹12,000', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',  category: 'Sarees' },
  { id: 2,  name: 'Kanchipuram Saree',     designer: 'Sabyasachi Mukherjee',  description: 'Traditional Kanchipuram saree with vibrant colors and patterns.',     price: '₹18,000', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',  category: 'Sarees' },
  { id: 3,  name: 'Pashmina Shawl',        designer: 'Manish Malhotra',       description: 'Luxurious pashmina shawl with delicate embroidery.',                  price: '₹9,500',  image: 'https://images.unsplash.com/photo-1520975922284-9f9a927b6bda?auto=format&fit=crop&w=800&q=80',  category: 'Shawls' },
  { id: 4,  name: 'Kalamkari Dupatta',     designer: 'Anita Dongre',          description: 'Hand-painted kalamkari dupatta on organic cotton.',                    price: '₹6,800',  image: 'https://images.unsplash.com/photo-1520975919530-6b6b0fda9ac1?auto=format&fit=crop&w=800&q=80',  category: 'Dupattas' },
  { id: 5,  name: 'Ikat Kurta',            designer: 'Tarun Tahiliani',       description: 'Contemporary ikat kurta with classic motifs.',                         price: '₹4,200',  image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',  category: 'Kurtas' },
  { id: 6,  name: 'Chanderi Saree',        designer: 'Rohit Bal',             description: 'Lightweight chanderi saree with silver zari borders.',                 price: '₹14,500', image: 'https://images.unsplash.com/photo-1520975851718-c7cfd256b5c5?auto=format&fit=crop&w=800&q=80',  category: 'Sarees' },
  { id: 7,  name: 'Ajrakh Stole',          designer: 'Payal Khandwala',       description: 'Natural-dyed ajrakh stole with geometric prints.',                     price: '₹2,900',  image: 'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=800&q=80',  category: 'Stoles' },
  { id: 8,  name: 'Phulkari Dupatta',      designer: 'Neeta Lulla',           description: 'Vibrant phulkari dupatta with floral patterns.',                      price: '₹7,200',  image: 'https://images.unsplash.com/photo-1520975851541-4a47a4b1cd13?auto=format&fit=crop&w=800&q=80',  category: 'Dupattas' },
  { id: 9,  name: 'Kullu Shawl',           designer: 'Abu Jani',              description: 'Warm Kullu shawl with traditional stripes.',                           price: '₹5,600',  image: 'https://images.unsplash.com/photo-1611838664099-0b3d3b2ad1c9?auto=format&fit=crop&w=800&q=80',  category: 'Shawls' },
  { id: 10, name: 'Block Print Kurta',     designer: 'Masaba Gupta',          description: 'Hand block-printed kurta in earthy tones.',                            price: '₹3,800',  image: 'https://images.unsplash.com/photo-1520975900460-1f8f1405c6b6?auto=format&fit=crop&w=800&q=80',  category: 'Kurtas' },
  { id: 11, name: 'Paithani Saree',        designer: 'Anju Modi',             description: 'Handwoven Paithani saree with peacock motifs.',                        price: '₹22,000', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80',  category: 'Sarees' },
  { id: 12, name: 'Bandhani Dupatta',      designer: 'Ritu Kumar',            description: 'Tie-dye bandhani dupatta with mirror work.',                           price: '₹5,400',  image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',  category: 'Dupattas' },
];

const categories = ['All', 'Sarees', 'Dupattas', 'Shawls', 'Stoles', 'Kurtas'];

function MiniNavbar({ selectedCategory, onSelectCategory }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: 12,
      marginBottom: 16,
      flexWrap: 'wrap',
    }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          style={{
            padding: '8px 14px',
            borderRadius: 20,
            border: selectedCategory === cat ? '2px solid #4f46e5' : '1px solid #ddd',
            background: selectedCategory === cat ? '#eef2ff' : '#fff',
            color: selectedCategory === cat ? '#3730a3' : '#333',
            cursor: 'pointer',
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

function HandloomCard({ handloom, onClick }) {
  return (
    <div
      style={{
        border: '1px solid #eee',
        borderRadius: 12,
        padding: 12,
        width: 240,
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        background: '#fff',
        cursor: 'pointer',
        transition: 'transform .15s ease, box-shadow .15s ease',
      }}
      onClick={() => onClick(handloom)}
    >
      <img
        src={handloom.image}
        alt={handloom.name}
        style={{
          width: '100%',
          height: 160,
          objectFit: 'cover',
          borderRadius: 10,
        }}
      />
      <div style={{ paddingTop: 10 }}>
        <div style={{ fontWeight: 700 }}>{handloom.name}</div>
        <div style={{ color: '#666', fontSize: 13 }}>{handloom.designer}</div>
        <div style={{ marginTop: 6, fontWeight: 700, color: '#111' }}>{handloom.price}</div>
      </div>
    </div>
  );
}

function DetailsModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
      zIndex: 1000,
    }} onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(960px, 95vw)',
          background: '#fff',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px', minWidth: 300 }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: '1 1 380px', minWidth: 300, padding: 24 }}>
            <h2 style={{ marginTop: 0 }}>{item.name}</h2>
            <div style={{ color: '#555', marginBottom: 8 }}><strong>Designer:</strong> {item.designer}</div>
            <div style={{ color: '#333', marginBottom: 12 }}>{item.description}</div>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 16 }}>{item.price}</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button style={{ padding: '10px 14px', borderRadius: 10, border: 'none', background: '#4f46e5', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Add to Cart</button>
              <button onClick={onClose} style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Handlooms() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    let items = handlooms.filter((h) =>
      h.name.toLowerCase().includes(filter.toLowerCase()) ||
      h.designer.toLowerCase().includes(filter.toLowerCase())
    );
    if (category !== 'All') {
      items = items.filter((h) => h.category === category);
    }
    if (sort === 'name') {
      items.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'designer') {
      items.sort((a, b) => a.designer.localeCompare(b.designer));
    } else if (sort === 'price') {
      items.sort((a, b) => parseInt(a.price.replace(/[^\d]/g, '')) - parseInt(b.price.replace(/[^\d]/g, '')));
    }
    return items;
  }, [filter, sort, category]);

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '24px 0 8px' }}>Handloom Crafts</h1>

      <MiniNavbar selectedCategory={category} onSelectCategory={setCategory} />

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 12,
          marginBottom: 16,
          flexWrap: 'wrap',
        }}
      >
        <input
          type="text"
          placeholder="Search by name or designer..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #ddd', width: 240 }}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #ddd' }}>
          <option value="">Sort by</option>
          <option value="name">Name</option>
          <option value="designer">Designer</option>
          <option value="price">Price</option>
        </select>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 16,
          padding: '0 16px 24px',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        {filtered.map((h) => (
          <HandloomCard key={h.id} handloom={h} onClick={setSelected} />
        ))}
        {filtered.length === 0 && (
          <p style={{ marginTop: 40, fontSize: 18, color: '#666', gridColumn: '1/-1', textAlign: 'center' }}>
            No handlooms found.
          </p>
        )}
      </div>

      <DetailsModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
