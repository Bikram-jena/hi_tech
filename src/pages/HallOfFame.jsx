import { HALL_OF_FAME, TOPPERS, SUBJECT_TOPPERS_2025 } from '../data/school';
import './PageCommon.css';

const REPUTED_COLLEGES = [
  { college: "IIT Kharagpur", students: 3, type: "IIT", icon: "🏛️" },
  { college: "IIT Bombay", students: 1, type: "IIT", icon: "🏛️" },
  { college: "NIT Rourkela", students: 5, type: "NIT", icon: "🎓" },
  { college: "NIT Bhubaneswar", students: 4, type: "NIT", icon: "🎓" },
  { college: "VSSUT Burla", students: 8, type: "Engineering", icon: "⚙️" },
  { college: "AIIMS Bhubaneswar", students: 3, type: "Medical", icon: "🏥" },
  { college: "SCB Medical College", students: 7, type: "Medical", icon: "🏥" },
  { college: "BITS Pilani", students: 2, type: "Engineering", icon: "⚙️" },
  { college: "NISER Bhubaneswar", students: 4, type: "Research", icon: "🔬" },
  { college: "CET Bhubaneswar", students: 10, type: "Engineering", icon: "⚙️" },
  { college: "Utkal University M.Sc", students: 12, type: "Science", icon: "📚" },
  { college: "KIIT University", students: 6, type: "Engineering", icon: "⚙️" },
];

export default function HallOfFame() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #1a2340 0%, #b45309 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.25)' }}>Excellence</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>🏆 Hall of Fame</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Celebrating the extraordinary achievements of Hi Tech students across the years</p>
          </div>
        </div>
      </section>

      {/* CHSE 2025 Toppers */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">CHSE 2025 · 100% Result</span>
            <h2 className="section-title">Board Toppers 2025</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>
              30+ students scored above 500 marks. School topper scored 564/600 (94%)
            </p>
          </div>
          <div style={{ marginBottom: 36, textAlign: 'center' }}>
            <img src="/images/toppers-board.png" alt="CHSE Toppers 2025" style={{ maxWidth: 700, width: '100%', borderRadius: 16, boxShadow: 'var(--shadow-lg)' }} />
          </div>
          <div className="results-grid">
            {TOPPERS.map((t, i) => (
              <div key={i} className={`result-card animate-scaleIn delay-${(i % 3) + 1}`}>
                <div style={{ fontSize: '2rem', marginBottom: 8 }}>{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '🏅'}</div>
                <span className="result-year">{t.rank}</span>
                <div className="result-title">{t.name}</div>
                <div className="result-student">{t.stream} · {t.year}</div>
                <div className="result-score">{t.score}</div>
                <div style={{ marginTop: 8, fontSize: '0.78rem', fontWeight: 600, color: 'var(--primary)', background: '#e0eaff', padding: '4px 12px', borderRadius: 100, display: 'inline-block' }}>→ {t.college}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Toppers */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Subject Excellence 2025</span>
            <h2 className="section-title">Individual Subject Toppers</h2>
            <div className="divider-accent" />
          </div>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
            {SUBJECT_TOPPERS_2025.map((t, i) => (
              <div key={i} className="card animate-scaleIn" style={{ padding: '28px 32px', textAlign: 'center', minWidth: 180, flex: 1, animationDelay: `${i * 0.1}s`, borderTop: '4px solid var(--primary)' }}>
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>🎖️</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)', marginBottom: 8 }}>{t.subject}</div>
                <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{t.name}</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--green)', fontFamily: "'Playfair Display', serif" }}>{t.score}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All-time Hall of Fame */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">All-Time Achievers</span>
            <h2 className="section-title">IIT · NIT · Medical Achievers</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>Students who made it to the most prestigious institutions in India</p>
          </div>
          <div className="grid-2" style={{ gap: 20 }}>
            {HALL_OF_FAME.map((h, i) => (
              <div key={i} className={`card animate-fadeUp delay-${(i % 4) + 1}`} style={{ padding: 24, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 48, height: 48, background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>🏆</div>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 3 }}>{h.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, marginBottom: 4 }}>{h.achievement}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Batch {h.batch} · {h.college}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reputed College Placements */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">College Placements</span>
            <h2 className="section-title">Where Our Students Go</h2>
            <div className="divider-accent" />
          </div>
          <div className="grid-4">
            {REPUTED_COLLEGES.map((c, i) => (
              <div key={i} className={`card animate-scaleIn delay-${(i % 4) + 1}`} style={{ padding: 22, textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)', marginBottom: 6 }}>{c.type}</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>{c.college}</div>
                <div style={{ background: '#e0eaff', color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 700, padding: '4px 12px', borderRadius: 100, display: 'inline-block' }}>{c.students}+ Students</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--primary)', padding: '50px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', marginBottom: 12 }}>Be the Next Hi Tech Legend!</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24 }}>Your name could be here next year. Admissions for 2026–27 are open now.</p>
          <a href="/admissions" className="btn-accent btn-lg">Apply for Admission</a>
        </div>
      </section>
    </main>
  );
}
