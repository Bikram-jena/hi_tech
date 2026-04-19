import { FACULTY_DEPTS } from '../data/school';
import './PageCommon.css';

export default function Faculty() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #1a2340 0%, #0f3265 50%, #1a4d8f 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Our Team</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Expert Faculty</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>50+ qualified educators across all science departments</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Science Departments</span>
            <h2 className="section-title">Meet Our Educators</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>Ph.D, NET qualified, and experienced teachers across all science subjects</p>
          </div>

          {FACULTY_DEPTS.map((dept, di) => (
            <div key={di} className="dept-section">
              <div className="dept-header">
                <div className="dept-icon" style={{ background: dept.bg, color: dept.color }}>{dept.icon}</div>
                <div>
                  <h3 style={{ color: dept.color, fontFamily: "'Plus Jakarta Sans'" }}>{dept.dept} Department</h3>
                  <span className="dept-count">{dept.faculty.length} Faculty Members</span>
                </div>
              </div>
              <div className="faculty-grid">
                {dept.faculty.map((f, i) => (
                  <div key={i} className="full-faculty-card animate-fadeUp" style={{ animationDelay: `${i * 0.08}s` }}>
                    <div className="full-faculty-avatar" style={{ background: `linear-gradient(135deg, ${dept.color}, ${dept.color}99)` }}>
                      {f.name.charAt(0)}
                    </div>
                    <h4>{f.name}</h4>
                    <span className="fac-dept-badge" style={{ background: dept.bg, color: dept.color }}>{f.role}</span>
                    <span className="fac-qual">{f.qual}</span>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginTop: 2 }}>Specialization: {f.specialization}</span>
                    <span className="fac-exp">{f.exp} experience</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Proctorial System */}
          <div className="card" style={{ padding: 36, marginTop: 16, background: 'linear-gradient(135deg, #f0f5ff, #fafbff)', borderColor: 'var(--primary)', borderTop: '4px solid var(--primary)' }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '2.5rem' }}>👥</div>
              <div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 10 }}>Proctorial Group System</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: 700, marginBottom: 16 }}>
                  Each student is assigned to a dedicated faculty proctor in a group of 15–20 students. The proctor tracks academic progress, attendance, behavior, and communicates with parents. This personalized mentorship is what transforms average students into toppers at Hi Tech.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {['Weekly Progress Reviews', 'Parent Communication', 'Daily Doubt Sessions', 'Monthly Performance Report', 'Career Counseling'].map(t => (
                    <span key={t} style={{ background: '#e0eaff', color: 'var(--primary)', fontSize: '0.76rem', fontWeight: 600, padding: '5px 13px', borderRadius: 100 }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Evening Classes info */}
          <div className="card" style={{ padding: 36, marginTop: 20, background: 'linear-gradient(135deg, #fffbeb, #fef9c3)', borderColor: 'var(--accent)', borderTop: '4px solid var(--accent)' }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '2.5rem' }}>🌙</div>
              <div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 10 }}>Evening Classes (6 PM – 8 PM)</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: 700 }}>
                  Faculty members voluntarily conduct evening classes for students who need extra attention or have doubts. This additional 2 hours daily makes a significant difference — many of our toppers credit evening classes for their high scores. Available Monday–Saturday.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
