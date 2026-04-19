import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/school';
import './PageCommon.css';

const CATEGORIES = ['All', 'Campus', 'Academics', 'Facilities', 'Events', 'Achievements'];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.category === active);

  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #0f3265 0%, #9333ea 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Visual Tour</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Photo Gallery</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>A real glimpse into campus life, events, labs, and achievements at Hi Tech</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 36 }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{ padding: '9px 20px', borderRadius: 100, border: `2px solid ${active === cat ? 'var(--primary)' : 'var(--border)'}`, background: active === cat ? 'var(--primary)' : 'white', color: active === cat ? 'white' : 'var(--text-secondary)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filtered.map((item, i) => (
              <div key={i} className={`gallery-item animate-scaleIn ${item.large ? 'large' : ''}`} style={{ animationDelay: `${i * 0.05}s`, padding: 0, overflow: 'hidden', background: '#e0eaff' }}>
                <img
                  src={item.img}
                  alt={item.label}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }}
                  onMouseOver={e => e.target.style.transform = 'scale(1.07)'}
                  onMouseOut={e => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(0deg, rgba(0,0,0,0.7), transparent)', color: 'white', padding: '20px 14px 12px', fontSize: '0.8rem', fontWeight: 600 }}>
                  {item.label}
                  <div style={{ fontSize: '0.68rem', opacity: 0.75 }}>{item.category}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 16 }}>
              📸 Follow us for more updates and student life moments
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://www.facebook.com/hitech.kuakhia/" target="_blank" rel="noreferrer" className="btn-primary">👍 Follow on Facebook</a>
              <a href="https://www.instagram.com/hitech_highersecondary_kuakhia" target="_blank" rel="noreferrer" className="btn-outline">📷 Follow on Instagram</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
