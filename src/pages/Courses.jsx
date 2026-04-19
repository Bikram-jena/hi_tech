import { Link } from 'react-router-dom';
import { COURSES } from '../data/school';
import './PageCommon.css';

export default function Courses() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #1a2340 0%, #1a4d8f 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Academics</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Science Courses & Programs</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>CHSE Odisha affiliated +2 Science streams and B.Sc Degree – 100% focused on science excellence</p>
          </div>
        </div>
      </section>

      {/* +2 Science Programs */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Higher Secondary (+2)</span>
            <h2 className="section-title">CHSE Odisha Science Programs</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>
              Class 11 & 12 science programs — PCM, PCB, PCMB streams with dedicated NEET & JEE coaching
            </p>
          </div>
          <div className="grid-3" style={{ gap: 28 }}>
            {COURSES.slice(0, 3).map((c, i) => (
              <div key={c.id} className="course-detail-card animate-fadeUp" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="cdc-header" style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color}cc)` }}>
                  <div className="cdc-icon">{c.icon}</div>
                  <h3>{c.name}</h3>
                  <p>{c.full}</p>
                </div>
                <div className="cdc-body">
                  <div className="cdc-info-row">
                    <div className="cdc-info-item"><span>Board</span><span>{c.board}</span></div>
                    <div className="cdc-info-item"><span>Duration</span><span>{c.duration}</span></div>
                    <div className="cdc-info-item"><span>Eligibility</span><span>{c.eligibility}</span></div>
                  </div>
                  <div className="cdc-subjects">
                    <h4>Subjects Offered</h4>
                    <ul>{c.subjects.map(s => <li key={s}>{s}</li>)}</ul>
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <h4 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: 8, fontFamily: "'Plus Jakarta Sans'" }}>Career Paths</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {c.careers.map(career => (
                        <span key={career} style={{ background: c.color + '18', color: c.color, fontSize: '0.72rem', fontWeight: 600, padding: '3px 10px', borderRadius: 100 }}>{career}</span>
                      ))}
                    </div>
                  </div>
                  <div className="cdc-fee">
                    <div><div className="fee-label">Annual Fees</div><div className="fee-val">₹{c.fee}</div></div>
                    <Link to="/admissions" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.82rem' }}>Apply</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Degree Program */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Degree Program</span>
            <h2 className="section-title">Hi Tech Degree College</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>Utkal University affiliated B.Sc degree with strong research focus</p>
          </div>
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            {[COURSES[3]].map((c) => (
              <div key={c.id} className="course-detail-card animate-scaleIn">
                <div className="cdc-header" style={{ background: `linear-gradient(135deg, ${c.color}, #c4871a)` }}>
                  <div className="cdc-icon">{c.icon}</div>
                  <h3>{c.name}</h3>
                  <p>{c.full}</p>
                </div>
                <div className="cdc-body">
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 18, fontSize: '0.9rem' }}>{c.description}</p>
                  <div className="cdc-info-row">
                    <div className="cdc-info-item"><span>Affiliated To</span><span>{c.board}</span></div>
                    <div className="cdc-info-item"><span>Duration</span><span>{c.duration}</span></div>
                    <div className="cdc-info-item"><span>Eligibility</span><span>{c.eligibility}</span></div>
                  </div>
                  <div className="cdc-subjects">
                    <h4>Programs Available</h4>
                    <ul>{c.subjects.map(s => <li key={s}>{s}</li>)}</ul>
                  </div>
                  <div className="cdc-fee">
                    <div><div className="fee-label">Annual Fees</div><div className="fee-val">₹{c.fee}</div></div>
                    <Link to="/admissions" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.82rem' }}>Apply Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Quick Comparison</span>
            <h2 className="section-title">Choose Your Stream</h2>
            <div className="divider-accent" />
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="fee-table" style={{ borderRadius: 12, overflow: 'hidden', maxWidth: 800, margin: '0 auto' }}>
              <thead>
                <tr>
                  <th>Stream</th>
                  <th>Main Subjects</th>
                  <th>Best For</th>
                  <th>Annual Fee</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 700, color: '#1a4d8f' }}>+2 PCM</td>
                  <td>Physics, Chemistry, Math</td>
                  <td>JEE · Engineering · IIT/NIT</td>
                  <td style={{ color: 'var(--green)', fontWeight: 600 }}>₹10,000–14,000</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, color: '#2d8a4e' }}>+2 PCB</td>
                  <td>Physics, Chemistry, Biology</td>
                  <td>NEET · MBBS · Medical</td>
                  <td style={{ color: 'var(--green)', fontWeight: 600 }}>₹10,000–14,000</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, color: '#7c3aed' }}>+2 PCMB</td>
                  <td>Physics, Chemistry, Math + Bio</td>
                  <td>Both JEE & NEET options</td>
                  <td style={{ color: 'var(--green)', fontWeight: 600 }}>₹12,000–16,000</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, color: '#e8a020' }}>B.Sc</td>
                  <td>Science specializations</td>
                  <td>Research · MSc · Teaching</td>
                  <td style={{ color: 'var(--green)', fontWeight: 600 }}>₹15,000–20,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--primary)', padding: '50px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', marginBottom: 12 }}>Not sure which stream to choose?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24 }}>Our counselors will help you pick the right path based on your interests and goals</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-white">Get Free Counseling</Link>
            <Link to="/admissions" className="btn-accent">Apply Now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
