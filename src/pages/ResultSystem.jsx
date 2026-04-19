import { useState } from 'react';
import './PageCommon.css';

const SAMPLE_STUDENTS = [
  { roll: '2025-SC-001', name: 'Aditya Kumar Swain', class: '12th Science (PCM)', scores: { physics: 92, chemistry: 88, math: 95, english: 85 } },
  { roll: '2025-SC-002', name: 'Sushrisangita Bindhani', class: '12th Science (PCB)', scores: { physics: 90, chemistry: 94, biology: 96, english: 88 } },
  { roll: '2025-SC-003', name: 'Suman Mohanty', class: '12th Science (PCM)', scores: { physics: 85, chemistry: 82, math: 91, english: 80 } },
  { roll: '2025-SC-004', name: 'Jyotiprakash Nayak', class: '12th Science (PCB)', scores: { physics: 88, chemistry: 90, biology: 92, english: 82 } },
];

const MONTHS = ['Monthly Exam 1 (Aug 2026)', 'Monthly Exam 2 (Sep 2026)', 'Monthly Exam 3 (Oct 2026)', 'Mid-Term (Nov 2026)'];

function ScoreBadge({ score }) {
  const color = score >= 90 ? '#2d8a4e' : score >= 75 ? '#1a4d8f' : score >= 60 ? '#e8a020' : '#dc2626';
  const bg = score >= 90 ? '#d4f4e2' : score >= 75 ? '#e0eaff' : score >= 60 ? '#fef3c7' : '#fee2e2';
  return <span style={{ background: bg, color, fontWeight: 700, fontSize: '0.88rem', padding: '3px 12px', borderRadius: 100, display: 'inline-block' }}>{score}%</span>;
}

export default function ResultSystem() {
  const [searchRoll, setSearchRoll] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[0]);
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = () => {
    setSearched(true);
    const found = SAMPLE_STUDENTS.find(s => s.roll.toLowerCase() === searchRoll.toLowerCase() || s.name.toLowerCase().includes(searchRoll.toLowerCase()));
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const total = result ? Object.values(result.scores).reduce((a, b) => a + b, 0) : 0;
  const avg = result ? Math.round(total / Object.values(result.scores).length) : 0;
  const grade = avg >= 90 ? 'A+' : avg >= 80 ? 'A' : avg >= 70 ? 'B+' : avg >= 60 ? 'B' : 'C';

  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #1a4d8f 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Monthly Exams</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>📊 Student Result Portal</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Parents and students can check monthly exam results online</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container" style={{ maxWidth: 820 }}>
          {/* Info */}
          <div className="card" style={{ padding: 28, marginBottom: 32, background: 'linear-gradient(135deg, #f0f5ff, #fafbff)', borderColor: 'var(--primary)' }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
              <span>📋</span> About Monthly Exam System
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 12 }}>
              Hi Tech Science School conducts rigorous <strong>monthly examinations</strong> for all students. These exams help parents and teachers track student progress throughout the academic year. Results are published online within 48 hours of exam completion.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {['Monthly Tests', 'Mid-Term Exams', 'Pre-Board Exams', 'Practice Tests', 'NEET/JEE Mocks'].map(t => (
                <span key={t} style={{ background: '#e0eaff', color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 600, padding: '5px 13px', borderRadius: 100 }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="card" style={{ padding: 32, marginBottom: 28 }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 20, fontSize: '1.1rem' }}>Search Your Result</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div className="form-group">
                <label>Roll Number / Student Name</label>
                <input
                  type="text"
                  placeholder="e.g. 2025-SC-001 or Aditya Swain"
                  value={searchRoll}
                  onChange={e => setSearchRoll(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <div className="form-group">
                <label>Select Exam</label>
                <select value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
                  {MONTHS.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
            </div>
            <button className="btn-primary btn-lg" onClick={handleSearch} style={{ width: '100%', justifyContent: 'center' }}>
              🔍 Search Result
            </button>
          </div>

          {/* Result Display */}
          {searched && notFound && (
            <div className="card" style={{ padding: 36, textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: 14 }}>🔍</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: 8 }}>Result Not Found</h3>
              <p style={{ color: 'var(--text-secondary)' }}>No result found for "<strong>{searchRoll}</strong>". Please check the roll number or contact the school office.</p>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 12 }}>Try sample: <code style={{ background: 'var(--bg-alt)', padding: '2px 8px', borderRadius: 5 }}>2025-SC-001</code></p>
            </div>
          )}

          {result && (
            <div className="card animate-scaleIn" style={{ padding: 32, borderTop: '4px solid var(--primary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 4 }}>Student Result</div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 4 }}>{result.name}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{result.class} · Roll: {result.roll}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, marginTop: 4 }}>{selectedMonth}</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: "'Playfair Display', serif", color: avg >= 80 ? 'var(--green)' : avg >= 60 ? 'var(--accent-dark)' : '#dc2626' }}>{avg}%</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>Grade: {grade}</div>
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="fee-table" style={{ borderRadius: 12, overflow: 'hidden' }}>
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Marks Obtained</th>
                      <th>Out of</th>
                      <th>Percentage</th>
                      <th>Remark</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(result.scores).map(([subj, score]) => (
                      <tr key={subj}>
                        <td style={{ textTransform: 'capitalize', fontWeight: 600 }}>{subj}</td>
                        <td>{score}</td>
                        <td>100</td>
                        <td><ScoreBadge score={score} /></td>
                        <td style={{ fontSize: '0.8rem', color: score >= 80 ? 'var(--green)' : score >= 60 ? 'var(--accent-dark)' : '#dc2626', fontWeight: 600 }}>{score >= 90 ? 'Excellent' : score >= 75 ? 'Very Good' : score >= 60 ? 'Good' : 'Needs Improvement'}</td>
                      </tr>
                    ))}
                    <tr style={{ background: '#f0f5ff' }}>
                      <td style={{ fontWeight: 700 }}>Total / Average</td>
                      <td style={{ fontWeight: 700 }}>{total}</td>
                      <td style={{ fontWeight: 700 }}>{Object.keys(result.scores).length * 100}</td>
                      <td><ScoreBadge score={avg} /></td>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>Grade {grade}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 14 }}>* This is a demo result. Actual portal will be integrated with the school management system. Contact 06725 271 169 for result queries.</p>
            </div>
          )}

          {/* Performance Chart Placeholder */}
          <div className="card" style={{ padding: 28, marginTop: 28, textAlign: 'center', background: 'var(--bg-alt)' }}>
            <div style={{ fontSize: '2rem', marginBottom: 12 }}>📈</div>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 8 }}>Performance Tracking</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 16, fontSize: '0.88rem' }}>Full performance dashboard with month-wise progress graphs will be available for enrolled students via the Hi Tech Student Portal.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:06725271169" className="btn-primary">📞 Contact School Office</a>
              <a href="https://wa.me/919040000000" target="_blank" rel="noreferrer" className="btn-accent">💬 WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
