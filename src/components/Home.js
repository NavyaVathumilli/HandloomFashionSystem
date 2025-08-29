import React from 'react';
import { Link } from 'react-router-dom';

const Section = ({ children, style }) => (
  <section style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 16px', ...style }}>
    {children}
  </section>
);

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          minHeight: '72vh',
          backgroundImage:
            "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(0deg, rgba(0,0,0,.55), rgba(0,0,0,.25))',
          }}
        />
        <div
          style={{
            position: 'relative',
            maxWidth: 1100,
            margin: '0 auto',
            padding: '80px 16px',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <h1 style={{ margin: 0, fontSize: 48, lineHeight: 1.1 }}>
            Celebrate the Art of Handloom
          </h1>
          <p style={{ maxWidth: 640, fontSize: 18, color: 'rgba(255,255,255,.9)' }}>
            Discover timeless sarees, shawls and handcrafted apparel from master
            artisans and iconic designers across India.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <Link
              to="/handlooms"
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                background: 'linear-gradient(135deg, #6b8cff, #4f46e5)',
                color: '#fff',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Explore Handlooms
            </Link>
            <Link
              to="/signup"
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                background: '#ffffff',
                color: '#111',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Join the Community
            </Link>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <Section>
        <h2 style={{ marginTop: 0 }}>Explore Categories</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: 16,
          }}
        >
          {[
            {
              title: 'Sarees',
              img:
                'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80',
            },
            {
              title: 'Dupattas',
              img:
                'https://images.unsplash.com/photo-1520975919530-6b6b0fda9ac1?auto=format&fit=crop&w=800&q=80',
            },
            {
              title: 'Shawls',
              img:
                'https://images.unsplash.com/photo-1611838664099-0b3d3b2ad1c9?auto=format&fit=crop&w=800&q=80',
            },
            {
              title: 'Kurtas',
              img:
                'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
            },
          ].map((c) => (
            <Link
              key={c.title}
              to="/handlooms"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                }}
              >
                <div style={{ height: 160, overflow: 'hidden' }}>
                  <img
                    src={c.img}
                    alt={c.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: 14, fontWeight: 700 }}>{c.title}</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section style={{ background: '#fff', borderRadius: 16, boxShadow: '0 6px 16px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24, alignItems: 'center' }}>
          <div>
            <h2 style={{ marginTop: 0 }}>About Handloom Fashions</h2>
            <p style={{ color: '#444', lineHeight: 1.7 }}>
              We connect artisan communities and celebrated designers to bring you
              ethically crafted garments. Each piece is a story woven with tradition,
              innovation, and a commitment to sustainability.
            </p>
            <ul style={{ color: '#333', lineHeight: 1.8 }}>
              <li>Ethically sourced and artisan-made</li>
              <li>Curated collections from top designers</li>
              <li>Transparent pricing and fair trade</li>
            </ul>
          </div>
          <div style={{ borderRadius: 16, overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80"
              alt="About Handloom"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </Section>

      {/* Call to action */}
      <Section>
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(107,140,255,0.12), rgba(79,70,229,0.12))",
            border: '1px solid #e5e7eb',
            borderRadius: 16,
            padding: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h3 style={{ marginTop: 0 }}>Be the first to know</h3>
            <div style={{ color: '#555' }}>
              Subscribe for new drops, designer stories and exclusive offers.
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', gap: 8 }}>
            <input
              placeholder="Enter your email"
              style={{ padding: '12px 14px', borderRadius: 10, border: '1px solid #ddd', minWidth: 260 }}
            />
            <button
              type="submit"
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                border: 'none',
                background: 'linear-gradient(135deg, #6b8cff, #4f46e5)',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </Section>

      {/* Contact */}
      <Section>
        <h2 style={{ marginTop: 0 }}>Contact</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
            <h4 style={{ marginTop: 0 }}>Get in Touch</h4>
            <div style={{ lineHeight: 1.9, color: '#444' }}>
              <div>Email: support@handloomfashions.example</div>
              <div>Phone: +91 98765 43210</div>
              <div>Address: 21 Craft Bazaar, Jaipur, India</div>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
            <h4 style={{ marginTop: 0 }}>Send a Message</h4>
            <form onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input placeholder="Your name" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #ddd' }} />
                <input placeholder="Your email" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #ddd' }} />
              </div>
              <textarea placeholder="Message" rows={4} style={{ width: '100%', marginTop: 10, padding: '10px 12px', borderRadius: 10, border: '1px solid #ddd', resize: 'vertical' }} />
              <button type="submit" style={{ marginTop: 10, padding: '10px 14px', borderRadius: 10, border: 'none', background: '#4f46e5', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Send</button>
            </form>
          </div>
        </div>
      </Section>

      <footer style={{ textAlign: 'center', color: '#666', padding: '24px 16px' }}>
        © {new Date().getFullYear()} Handloom Fashions. All rights reserved.
      </footer>
    </div>
  );
};

export default Home; 