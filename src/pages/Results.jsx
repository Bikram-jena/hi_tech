import { TOPPERS, SUBJECT_TOPPERS_2025 } from '../data/school';
import { Link } from 'react-router-dom';
import './PageCommon.css';

const PASS_STATS = [
  { year: '2025', science: '100%', note: '30+ above 500 marks · Topper: 564/600' },
  { year: '2024', science: '99%', note: 'NEET & JEE qualified students' },
  { year: '2023', science: '98%', note: '100% Commerce, multiple state rankers' },
  { year: '2022', science: '97%', note: 'IIT selection – JEE Advanced' },
];

export default function Results() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #1a4d8f 0%, #e8a020 150%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Academic Excellence</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Results & Achievements</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Celebrating our students' extraordinary board results year after year</p>
          </div>
        </div>
      </section>

      {/* 2025 Toppers real photo */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">CHSE 2025 – 100% Result</span>
            <h2 className="section-title">Once Again We Proved Our Strength</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>30+ students scored above 500 marks – Top scorer: 564/600 (94.00%)</p>
          </div>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <img src="/images/toppers-board.png" alt="Hi Tech CHSE Toppers 2025" style={{ maxWidth: 800, width: '100%', borderRadius: 16, boxShadow: 'var(--shadow-lg)', border: '3px solid var(--accent)' }} />
          </div>
          <div className="results-grid">
            {TOPPERS.map((t, i) => (
              <div key={i} className={`result-card animate-scaleIn delay-${(i % 3) + 1}`}>
                <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '🏅'}</div>
                <span className="result-year">{t.rank}</span>
                <div className="result-title">{t.name}</div>
                <div className="result-student">{t.stream} · {t.year}</div>
                <div className="result-score">{t.score}</div>
                <div style={{ marginTop: 8, fontSize: '0.76rem', fontWeight: 600, color: 'var(--primary)', background: '#e0eaff', padding: '3px 10px', borderRadius: 100, display: 'inline-block' }}>→ {t.college}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Toppers */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">2025 – Subject Excellence</span>
            <h2 className="section-title">Individual Subject Toppers</h2>
            <div className="divider-accent" />
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
            {SUBJECT_TOPPERS_2025.map((t, i) => (
              <div key={i} className={`card animate-scaleIn delay-${i + 1}`} style={{ padding: '26px 28px', textAlign: 'center', minWidth: 170, flex: 1, borderTop: '4px solid var(--primary)' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: 10 }}>🎖️</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)', marginBottom: 8 }}>{t.subject}</div>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>{t.name}</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--green)', fontFamily: "'Playfair Display', serif" }}>{t.score}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Year-wise */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Track Record</span>
            <h2 className="section-title">Year-wise Performance</h2>
            <div className="divider-accent" />
          </div>
          <div className="grid-4" style={{ gap: 20 }}>
            {PASS_STATS.map((r, i) => (
              <div key={i} className={`card animate-fadeUp delay-${i + 1}`} style={{ padding: 24, textAlign: 'center', borderTop: '4px solid var(--primary)' }}>
                <div style={{ fontSize: '1.8rem', fontFamily: "'Playfair Display', serif", fontWeight: 700, color: 'var(--primary)', marginBottom: 8 }}>{r.year}</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green)', fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>{r.science}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{r.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly results CTA */}
      <section style={{ background: 'var(--bg-alt)', padding: '50px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>📊</div>
          <h2 style={{ marginBottom: 12 }}>Check Monthly Exam Results</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Parents can check their child's monthly exam performance online through our student result portal</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/result-portal" className="btn-primary btn-lg">📊 Student Result Portal</Link>
            <Link to="/hall-of-fame" className="btn-outline btn-lg">🏆 Hall of Fame</Link>
          </div>
        </div>
      </section>

      <section style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🏆</div>
          <h2 style={{ color: 'white', marginBottom: 12 }}>Your Name Could Be Here Next Year!</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28, maxWidth: 480, margin: '0 auto 28px' }}>Join Hi Tech and be part of our legacy of excellence. Admissions for 2026–27 are open.</p>
          <Link to="/admissions" className="btn-accent btn-lg">Apply Now</Link>
        </div>
      </section>
    </main>
  );
}
