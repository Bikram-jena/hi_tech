import { FACILITIES } from '../data/school';
import './PageCommon.css';

export default function Facilities() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #0f3265 0%, #1a6636 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Infrastructure</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>World-Class Facilities</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Premium infrastructure across every aspect of student life and learning</p>
          </div>
        </div>
      </section>

      {/* All Facilities Grid */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Campus Infrastructure</span>
            <h2 className="section-title">Everything You Need, Under One Roof</h2>
            <div className="divider-accent" />
          </div>
          <div className="facilities-grid">
            {FACILITIES.map((f, i) => (
              <div key={i} className={`facility-card animate-scaleIn delay-${(i % 4) + 1}`}>
                <div className="facility-icon">{f.icon}</div>
                <span style={{ display: 'inline-block', background: '#e0eaff', color: 'var(--primary)', fontSize: '0.68rem', fontWeight: 700, padding: '2px 10px', borderRadius: 100, marginBottom: 10, letterSpacing: '0.04em' }}>{f.tag}</span>
                <h3>{f.name}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hostel Highlight */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="two-col-layout">
            <div className="animate-slideLeft">
              <span className="section-tag">Premium Hostel</span>
              <h2 className="section-title">A Home Away From Home</h2>
              <div className="divider-accent" style={{ margin: '12px 0 20px', marginLeft: 0 }} />
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 16 }}>
                Our premium hostel facility offers separate blocks for boys and girls with all modern amenities. Students from across Jajpur district and neighbouring areas stay with us in a safe, disciplined, and nurturing environment.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 20 }}>
                {[
                  { icon: '🍱', text: '4-Time Nutritious Meals daily (Breakfast, Lunch, Snacks, Dinner)' },
                  { icon: '🔒', text: '24/7 Security with CCTV monitoring at all entry and exit points' },
                  { icon: '👤', text: 'Dedicated Warden & Caretaker for round-the-clock student care' },
                  { icon: '📶', text: 'High-speed Wi-Fi throughout the hostel premises' },
                  { icon: '🚿', text: 'Clean washrooms with hot water facility available' },
                  { icon: '📚', text: 'Study room and library access in hostel block' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', background: 'white', borderRadius: 12, padding: '12px 14px', border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-slideRight">
              <div style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', borderRadius: 20, padding: 36, color: 'white', textAlign: 'center' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>🏠</div>
                <h3 style={{ color: 'white', marginBottom: 8, fontSize: '1.3rem' }}>Premium Hostel Facility</h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28, fontSize: '0.88rem' }}>Separate blocks for boys and girls with premium amenities</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  {[
                    { val: '4x', label: 'Meals Per Day' },
                    { val: '24/7', label: 'Security & CCTV' },
                    { val: '100%', label: 'Wi-Fi Coverage' },
                    { val: 'Free', label: 'Study Room Access' },
                  ].map(s => (
                    <div key={s.label} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px 10px' }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 700, fontFamily: "'Playfair Display', serif", color: 'var(--accent-light)' }}>{s.val}</div>
                      <div style={{ fontSize: '0.72rem', opacity: 0.75, marginTop: 3 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Labs Highlight */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="two-col-layout" style={{ direction: 'rtl' }}>
            <div style={{ direction: 'ltr' }} className="animate-slideRight">
              <span className="section-tag">Premium Labs</span>
              <h2 className="section-title">State-of-the-Art Science Labs</h2>
              <div className="divider-accent" style={{ margin: '12px 0 20px', marginLeft: 0 }} />
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 16 }}>
                Hi Tech has invested heavily in premium laboratory infrastructure. Our Physics, Chemistry, Biology, and Computer labs are equipped with modern instruments, chemicals, and specimens that go beyond the CHSE syllabus.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 20 }}>
                Each lab has <strong>mastered lab technicians</strong> who assist students during practicals. The labs are open beyond class hours for students who want additional practice — especially important for NEET and JEE preparation.
              </p>
              {['Physics Lab – Optics, Mechanics, Electricity equipment', 'Chemistry Lab – Organic & Inorganic experiment kits', 'Biology Lab – Microscopes, Specimens, Dissection tools', 'Computer Lab – 60+ PCs with internet & programming tools'].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'center' }}>
                  <span style={{ color: 'var(--green)', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ direction: 'ltr' }} className="animate-slideLeft">
              <img src="/images/computer-lab.png" alt="Computer Lab" style={{ width: '100%', borderRadius: 16, boxShadow: 'var(--shadow-lg)', marginBottom: 16 }} />
              <img src="/images/classroom.png" alt="Classroom" style={{ width: '100%', borderRadius: 16, boxShadow: 'var(--shadow-lg)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Transport */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Bus Service</span>
            <h2 className="section-title">Extensive Transport Network</h2>
            <div className="divider-accent" />
          </div>
          <div className="grid-3" style={{ gap: 24 }}>
            {[
              { icon: '🚌', title: '12 School Buses', desc: 'Fleet of 12 buses serving students across Jajpur district, Chandipur, and 30+ nearby villages' },
              { icon: '🗺️', title: '30+ Routes', desc: 'Comprehensive route coverage including Jajpur Road, Kuakhia, Chandipur, Dharmasala and surrounding areas' },
              { icon: '⏱️', title: 'Safe & Timely', desc: 'Experienced drivers, conductors, and GPS tracking for safe and on-time transport every school day' },
            ].map((t, i) => (
              <div key={i} className="card" style={{ padding: 28, textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>{t.icon}</div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 8 }}>{t.title}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stationary Shop & Canteen */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 28 }}>
            <div className="card" style={{ padding: 32, borderTop: '4px solid var(--accent)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>🛒</div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 12 }}>On-Campus Stationary Shop</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                A fully stocked stationary shop inside the campus means students never have to go out for supplies. Stock includes NCERT and CHSE textbooks, notebooks, drawing instruments, lab equipment, pens, and more — all at affordable prices.
              </p>
            </div>
            <div className="card" style={{ padding: 32, borderTop: '4px solid var(--green)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>🍱</div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 12 }}>Hygienic Canteen & Food</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                The school canteen serves hygienic, affordable meals and snacks. Hostel students enjoy 4 balanced meals daily — breakfast, lunch, evening snacks, and dinner — prepared by experienced cooks in a clean kitchen facility.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
