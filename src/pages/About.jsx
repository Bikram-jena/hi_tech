import { Link } from 'react-router-dom';
import { Award, Users, BookOpen, TrendingUp } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';
import './PageCommon.css';

export default function About() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #0f3265 0%, #1a4d8f 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>About Us</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Our Story & Mission</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 540, margin: '0 auto' }}>
              Tamasoma Jyotirgmaya – From Darkness to Light. Building science excellence since 2008 in Kuakhia, Jajpur.
            </p>
          </div>
        </div>
      </section>

      {/* Campus Photo Strip */}
      <section style={{ background: 'var(--primary-dark)', padding: '0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', height: 280 }}>
          {['/images/campus-front-1.png', '/images/flag-hoisting-2.png', '/images/campus-front-2.png'].map((img, i) => (
            <div key={i} style={{ overflow: 'hidden', position: 'relative' }}>
              <img src={img} alt="Campus" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85, transition: 'transform 0.4s' }} onMouseOver={e => e.target.style.transform = 'scale(1.05)'} onMouseOut={e => e.target.style.transform = ''} />
            </div>
          ))}
        </div>
      </section>

      {/* History */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="two-col-layout">
            <div className="animate-slideLeft">
              <span className="section-tag">Our History</span>
              <h2 className="section-title">Established in 2008</h2>
              <div className="divider-accent" style={{ margin: '12px 0 20px', marginLeft: 0 }} />
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 16 }}>
                <strong>Hi Tech Science Higher Secondary School</strong> was founded in 2008 with a singular vision — to provide premium science education to students of Kuakhia and surrounding areas of Jajpur district in Odisha. The institution carries the motto <em>"Tamasoma Jyotirgmaya"</em> — Lead us from darkness to light.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 16 }}>
                What began as a modest science college has grown into one of the most respected educational institutions in Eastern Odisha. Today Hi Tech is synonymous with academic excellence, strict discipline, and the incredible transformation of average students into board toppers and competitive exam qualifiers.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85 }}>
                Affiliated to <strong>CHSE Odisha</strong> for +2 Science programs and <strong>Utkal University</strong> for degree courses, the school has consistently delivered 95–100% pass rates, state rank holders, IIT/NIT selections, NEET qualifiers, and MBBS students every year.
              </p>
            </div>
            <div className="about-stats-grid animate-slideRight">
              {[
                { icon: <Award size={26} />, val: '16+', label: 'Years of Excellence', color: '#1a4d8f' },
                { icon: <Users size={26} />, val: '3000+', label: 'Alumni Strong', color: '#2d8a4e' },
                { icon: <BookOpen size={26} />, val: '50+', label: 'Expert Faculty', color: '#e8a020' },
                { icon: <TrendingUp size={26} />, val: '100%', label: 'CHSE Pass Rate 2025', color: '#7c3aed' },
              ].map((s, i) => (
                <div key={i} className="about-stat-card" style={{ '--c': s.color }}>
                  <div className="about-stat-icon" style={{ color: s.color, background: s.color + '18' }}>{s.icon}</div>
                  <div className="about-stat-val">{s.val}</div>
                  <div className="about-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best College Badge Section */}
      <section style={{ background: 'linear-gradient(135deg, #e8a020, #c4871a)', padding: '50px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: 14 }}>🏆</div>
          <h2 style={{ color: 'white', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: 12 }}>
            Best College in Eastern Odisha
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: 600, margin: '0 auto', lineHeight: 1.75 }}>
            Recognized across Jajpur, Kendrapara, Bhadrak, and Cuttack districts as the premier destination for science education. Our track record of transforming average students into toppers speaks louder than any award.
          </p>
        </div>
      </section>

      {/* Motto Section */}
      <section className="section-pad bg-white">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div style={{ background: 'linear-gradient(135deg, #f0f5ff, #e8effe)', border: '1px solid var(--border)', borderRadius: 20, padding: 36, borderTop: '4px solid var(--primary)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>🎯</div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 12 }}>Our Mission</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                To provide accessible, high-quality science education aligned with CHSE Odisha standards, fostering academic excellence, moral values, and holistic development through dedicated teaching, modern infrastructure, and personalized mentorship.
              </p>
            </div>
            <div style={{ background: 'linear-gradient(135deg, #fffbeb, #fef3c7)', border: '1px solid var(--border)', borderRadius: 20, padding: 36, borderTop: '4px solid var(--accent)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>🌟</div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 12 }}>Our Vision</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                To be the leading science institution in Odisha — producing well-rounded graduates who excel in board exams, competitive tests like JEE & NEET, and professional life, contributing positively to society and the nation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Leadership</span>
            <h2 className="section-title">Principal's Message</h2>
            <div className="divider-accent" />
          </div>
          <div className="principal-card">
            <div className="principal-avatar">P</div>
            <div className="principal-content">
              <blockquote>
                "At Hi Tech, we believe every student carries within them the potential for greatness. Our role as educators is to ignite that potential with the right environment, rigorous curriculum, and genuine care. We don't just teach — we nurture. We don't just grade — we guide. The stories of our students who scored 60% in 10th and achieved 90%+ in CHSE are not miracles — they are the result of discipline, dedication, and a school that refuses to give up on any student. I invite every aspiring young mind to join our family."
              </blockquote>
              <div className="principal-info">
                <strong>The Principal</strong>
                <span>Hi Tech Science Higher Secondary School & Degree College, Kuakhia, Jajpur</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School in Action Photos */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Campus Life</span>
            <h2 className="section-title">School in Action</h2>
            <div className="divider-accent" />
          </div>
          <div className="gallery-grid">
            {[
              { img: '/images/assembly.png', label: 'Morning Assembly – 2000+ Students', large: true },
              { img: '/images/classroom.png', label: 'Classroom Session' },
              { img: '/images/computer-lab.png', label: 'Computer Lab' },
              { img: '/images/flag-hoisting-1.png', label: 'Republic Day Celebration' },
              { img: '/images/annual-function.png', label: 'Annual Function', large: true },
              { img: '/images/scholarship-event.png', label: 'Scholarship Distribution' },
            ].map((item, i) => (
              <div key={i} className={`gallery-item ${item.large ? 'large' : ''}`} style={{ padding: 0, overflow: 'hidden', background: '#e0eaff' }}>
                <img src={item.img} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} onMouseOver={e => e.target.style.transform = 'scale(1.06)'} onMouseOut={e => e.target.style.transform = ''} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(0deg, rgba(0,0,0,0.65), transparent)', color: 'white', padding: '18px 14px 10px', fontSize: '0.78rem', fontWeight: 600 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliation */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Recognition</span>
            <h2 className="section-title">Affiliation & Recognition</h2>
            <div className="divider-accent" />
          </div>
          <div className="grid-3">
            {[
              { icon: '📋', title: 'CHSE Odisha', desc: 'Affiliated to Council of Higher Secondary Education, Odisha for +2 Science programs' },
              { icon: '🎓', title: 'Utkal University', desc: 'B.Sc degree college affiliated to Utkal University, Odisha' },
              { icon: '🏛️', title: 'Govt. Recognized', desc: 'Recognized by the Government of Odisha, Department of School & Mass Education' },
            ].map((a, i) => (
              <div key={i} className="card" style={{ padding: 28, textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>{a.icon}</div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 8 }}>{a.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--primary)', padding: '50px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: 12 }}>Ready to Join the Hi Tech Family?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24 }}>Admissions for 2026–27 session are now open</p>
          <Link to="/admissions" className="btn-accent btn-lg">Apply for Admission</Link>
        </div>
      </section>
    </main>
  );
}
