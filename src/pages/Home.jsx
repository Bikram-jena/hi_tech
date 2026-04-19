import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ChevronLeft, Star, Phone, MapPin, Award, Users, TrendingUp, BookOpen, Calendar, Bell } from 'lucide-react';
import {
  SCHOOL_INFO, HERO_SLIDES, COURSES, WHY_CHOOSE,
  TOPPERS, TESTIMONIALS_STUDENTS, TESTIMONIALS_PARENTS,
  NOTICES, FACILITIES, SUBJECT_TOPPERS_2025
} from '../data/school';
import './Home.css';

/* ── Hero Slider ─────────────────────────────────────── */
function HeroSlider() {
  const [cur, setCur] = useState(0);
  const timer = useRef(null);

  const goTo = (i) => setCur((i + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    timer.current = setInterval(() => setCur(c => (c + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(timer.current);
  }, []);

  const slide = HERO_SLIDES[cur];

  return (
    <section className="hero-slider">
      {HERO_SLIDES.map((s, i) => (
        <div
          key={i}
          className={`hero-bg-img${i === cur ? ' active' : ''}`}
          style={{ backgroundImage: `url(${s.img})` }}
        />
      ))}
      <div className="hero-overlay" />

      {/* Floating badge */}
      <div className="hero-floater animate-popIn">
        <span className="hero-floater-icon">🏆</span>
        <span>Best Science College · Eastern Odisha</span>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-badge-wrap">
            <span className="hero-badge">{slide.badge}</span>
          </div>
          <h1 className="hero-title" key={cur}>
            {slide.title.split('\n').map((l, i) => (
              <span key={i} className="hero-title-line">{l}{i < 1 ? <br /> : ''}</span>
            ))}
          </h1>
          <p className="hero-sub" key={`s${cur}`}>{slide.subtitle}</p>
          <p className="hero-desc" key={`d${cur}`}>{slide.desc}</p>
          <div className="hero-ctas">
            <Link to={slide.link1} className="btn-accent btn-lg hero-cta-main">
              {slide.cta} <ArrowRight size={18} />
            </Link>
            <Link to={slide.link2} className="btn-glass btn-lg">
              {slide.cta2}
            </Link>
          </div>
        </div>

        {/* Stats sidebar */}
        <div className="hero-stats-sidebar">
          {SCHOOL_INFO.stats.map((s, i) => (
            <div key={i} className="hero-stat-card animate-fadeUp" style={{ animationDelay: `${i * 0.12}s` }}>
              <span className="hsc-val">{s.value}</span>
              <span className="hsc-label">{s.label}</span>
            </div>
          ))}
          <a href="tel:06725271169" className="hero-call-card">
            <Phone size={18} />
            <div>
              <span>Call Admissions</span>
              <strong>06725 271 169</strong>
            </div>
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="hero-bottom-bar">
        <div className="container hero-bottom-inner">
          <div className="hero-info-pill"><MapPin size={13}/> Kuakhia, Jajpur, Odisha</div>
          <div className="hero-info-pill"><BookOpen size={13}/> CHSE Odisha Affiliated</div>
          <div className="hero-info-pill"><Award size={13}/> Est. 2008</div>
          <div className="hero-info-pill"><TrendingUp size={13}/> 100% Result 2025</div>
        </div>
      </div>

      {/* Controls */}
      <button className="slider-arrow prev" onClick={() => goTo(cur - 1)}><ChevronLeft size={20}/></button>
      <button className="slider-arrow next" onClick={() => goTo(cur + 1)}><ChevronRight size={20}/></button>
      <div className="slider-dots">
        {HERO_SLIDES.map((_, i) => (
          <button key={i} className={`sdot${i === cur ? ' on' : ''}`} onClick={() => goTo(i)} />
        ))}
      </div>
    </section>
  );
}

/* ── Notice Ticker ───────────────────────────────────── */
function Ticker() {
  return (
    <div className="ticker-bar">
      <span className="ticker-label"><Bell size={13}/> Latest Updates</span>
      <div className="ticker-scroll">
        <div className="ticker-inner">
          {[...NOTICES, ...NOTICES].map((n, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot" style={{ background: n.color }} />
              <span className="ticker-dt">{n.date}</span>
              {n.title}
              {n.urgent && <span className="ticker-new">NEW</span>}
              <span className="ticker-sep">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main Home ───────────────────────────────────────── */
export default function Home() {
  return (
    <main className="home-page">
      <HeroSlider />
      <Ticker />

      {/* ── Best College Banner ── */}
      <div className="best-banner">
        <div className="container best-inner">
          <div className="best-left">
            <img src="/images/logo.png" alt="Logo" className="best-logo" />
            <div>
              <div className="best-pill">🏆 BEST SCIENCE COLLEGE IN EASTERN ODISHA</div>
              <h2 className="best-title">Hi Tech Science Higher Secondary School</h2>
              <p className="best-sub">Tamasoma Jyotirgmaya · CHSE Odisha Affiliated · Est. 2008 · Kuakhia, Jajpur</p>
            </div>
          </div>
          <div className="best-right">
            {[['100%', 'CHSE Result 2025'], ['564', 'Top Score 2025'], ['30+', 'Above 500 Marks'], ['50+', 'Expert Faculty']].map(([v, l]) => (
              <div key={l} className="best-stat"><span>{v}</span><small>{l}</small></div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why Choose ── */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Hi Tech?</span>
            <h2 className="section-title">The Transformation College</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>
              Students scoring 50–60% in 10th board have achieved 90%+ in CHSE under our proven system
            </p>
          </div>
          <div className="why-grid">
            {WHY_CHOOSE.map((item, i) => (
              <div key={i} className={`why-card animate-fadeUp delay-${(i % 4) + 1}`}>
                <div className="why-icon-wrap">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Real Campus Photos Strip ── */}
      <section className="photo-strip">
        <div className="photo-strip-grid">
          {[
            { img: '/images/assembly.png', label: 'Morning Assembly – 2000+ Students' },
            { img: '/images/flag-hoisting-2.png', label: 'National Day Celebration' },
            { img: '/images/annual-function.png', label: 'Annual Function' },
            { img: '/images/classroom.png', label: 'Classroom Sessions' },
            { img: '/images/computer-lab.png', label: 'Computer Lab' },
          ].map((p, i) => (
            <div key={i} className="photo-strip-item">
              <img src={p.img} alt={p.label} />
              <div className="photo-strip-label">{p.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Courses ── */}
      <section className="section-pad" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Programs Offered</span>
            <h2 className="section-title">Science Courses</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>CHSE Odisha Science streams with dedicated NEET & JEE coaching</p>
          </div>
          <div className="courses-grid">
            {COURSES.map((c, i) => (
              <Link to="/courses" key={c.id} className={`course-big-card animate-fadeUp delay-${i + 1}`} style={{ '--cc': c.color }}>
                <div className="cbc-top">
                  <span className="cbc-icon">{c.icon}</span>
                  <div className="cbc-tag">{c.board}</div>
                </div>
                <h3 className="cbc-name">{c.name}</h3>
                <p className="cbc-full">{c.full}</p>
                <div className="cbc-subjects">
                  {c.subjects.slice(0, 3).map(s => <span key={s}>{s}</span>)}
                </div>
                <div className="cbc-footer">
                  <span className="cbc-fee">₹{c.fee}</span>
                  <span className="cbc-arrow"><ChevronRight size={16}/></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Toppers Section with real photo ── */}
      <section className="toppers-section">
        <div className="container">
          <div className="toppers-layout">
            <div className="toppers-left">
              <span className="section-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>CHSE 2025 · 100% Result</span>
              <h2 style={{ color: '#fff', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', margin: '14px 0 12px' }}>Once Again We<br />Proved Our Strength</h2>
              <p style={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.75, marginBottom: 24, fontSize: '0.95rem' }}>
                30+ students scored above 500 marks. Our school topper scored <strong style={{ color: 'var(--accent-light)' }}>564/600 (94%)</strong>. Students continue to secure seats at IIT, NIT, AIIMS and top medical colleges.
              </p>
              <div className="toppers-sub-stats">
                {[['30+', 'Above 500 Marks'], ['5', 'State Rank Holders'], ['IIT/NIT', 'Selections'], ['NEET', 'Qualifiers']].map(([v, l]) => (
                  <div key={l} className="tss"><span>{v}</span><small>{l}</small></div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
                <Link to="/hall-of-fame" className="btn-accent">🏆 Hall of Fame <ArrowRight size={16}/></Link>
                <Link to="/results" className="btn-glass">View All Results</Link>
              </div>
            </div>
            <div className="toppers-right">
              <div className="toppers-photo-frame">
                <img src="/images/toppers-board.png" alt="CHSE Toppers 2025" className="toppers-photo" />
                <div className="toppers-photo-badge">CHSE 2025 – 100% Result ✨</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Subject Toppers ── */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">2025 Subject Excellence</span>
            <h2 className="section-title">Subject-wise Toppers</h2>
            <div className="divider-accent" />
          </div>
          <div className="subj-toppers-row">
            {SUBJECT_TOPPERS_2025.map((t, i) => (
              <div key={i} className={`subj-card animate-scaleIn delay-${i + 1}`}>
                <div className="subj-medal">{['🥇','🥈','🥉','🏅','🎖️'][i]}</div>
                <div className="subj-label">{t.subject}</div>
                <div className="subj-name">{t.name}</div>
                <div className="subj-score">{t.score}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Transformation Stories ── */}
      <section className="section-pad transform-bg">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Real Student Stories</span>
            <h2 className="section-title">The Hi Tech Transformation</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>
              Average 10th scorers who became toppers, IIT students, and MBBS doctors after joining Hi Tech
            </p>
          </div>
          <div className="transform-grid">
            {TESTIMONIALS_STUDENTS.map((t, i) => (
              <div key={i} className={`transform-card animate-fadeUp delay-${i + 1}`}>
                <div className="tc-before-after">{t.transform}</div>
                <div className="tc-stars">{[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#e8a020" color="#e8a020" />)}</div>
                <p className="tc-quote">"{t.text}"</p>
                <div className="tc-author">
                  <div className="tc-avatar">{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Parents Say ── */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Parent Voices</span>
            <h2 className="section-title">What Parents Say</h2>
            <div className="divider-accent" />
          </div>
          <div className="grid-3" style={{ gap: 22 }}>
            {TESTIMONIALS_PARENTS.map((t, i) => (
              <div key={i} className={`parent-card card animate-fadeUp delay-${i + 1}`}>
                <div className="pc-quote-icon">"</div>
                <div className="pc-stars">{[...Array(5)].map((_, j) => <Star key={j} size={13} fill="#e8a020" color="#e8a020" />)}</div>
                <p className="pc-text">{t.text}</p>
                <div className="pc-author">
                  <div className="pc-avatar">{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Facilities Showcase ── */}
      <section className="section-pad" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Infrastructure</span>
            <h2 className="section-title">World-Class Facilities</h2>
            <div className="divider-accent" />
          </div>
          <div className="fac-grid">
            {FACILITIES.slice(0, 8).map((f, i) => (
              <div key={i} className={`fac-card animate-fadeUp delay-${(i % 4) + 1}`}>
                <div className="fac-icon">{f.icon}</div>
                <div className="fac-info">
                  <div className="fac-name">{f.name}</div>
                  <div className="fac-tag">{f.tag}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/facilities" className="btn-outline">View All Facilities <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      {/* ── Notices & Scholarships ── */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="notices-layout-big">
            {/* Notice Board */}
            <div>
              <div className="notice-board-header">
                <Bell size={18} color="var(--primary)"/>
                <h3>Notice Board & Updates</h3>
                <span className="nb-live">LIVE</span>
              </div>
              <div className="notice-list">
                {NOTICES.map((n, i) => (
                  <div key={i} className={`notice-row animate-fadeUp delay-${Math.min(i + 1, 5)}`}>
                    <div className="nr-date-block" style={{ background: n.color + '18', borderColor: n.color + '44' }}>
                      <span className="nr-day" style={{ color: n.color }}>{n.date.split(' ')[0]}</span>
                      <span className="nr-month" style={{ color: n.color }}>{n.date.split(' ').slice(1).join(' ')}</span>
                    </div>
                    <div className="nr-body">
                      <span className="nr-tag" style={{ background: n.color + '20', color: n.color }}>{n.tag}</span>
                      <p className="nr-title">{n.title}</p>
                    </div>
                    {n.urgent && <span className="nr-urgent">NEW</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Scholarship & Recent Activity */}
            <div>
              <div className="scholarship-card">
                <div className="sc-header">
                  <span className="sc-icon">🎓</span>
                  <div>
                    <h3>Scholarships Available</h3>
                    <p>For session 2026–27</p>
                  </div>
                </div>
                {[
                  { name: 'Merit Scholarship', desc: '80%+ in 10th board – Up to 50% fee waiver', color: '#1a4d8f' },
                  { name: 'State Rank Holder', desc: 'CHSE state rank – Full scholarship available', color: '#2d8a4e' },
                  { name: 'PRERANA Scholarship', desc: 'Govt of Odisha – SC/ST/OBC students', color: '#7c3aed' },
                  { name: 'Girls Special Grant', desc: 'Special fee concession for girl students', color: '#e8a020' },
                  { name: 'Financial Aid', desc: 'Income-based aid – Contact admission office', color: '#0891b2' },
                ].map((s, i) => (
                  <div key={i} className="sc-item">
                    <div className="sc-dot" style={{ background: s.color }} />
                    <div>
                      <div className="sc-name">{s.name}</div>
                      <div className="sc-desc">{s.desc}</div>
                    </div>
                  </div>
                ))}
                <Link to="/admissions" className="btn-primary" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}>
                  Apply for Scholarship
                </Link>
              </div>

              {/* Recent Activity */}
              <div className="activity-card">
                <h3 className="activity-header"><span>📸</span> Recent Activities</h3>
                <div className="activity-grid">
                  {[
                    { img: '/images/scholarship-event.png', label: 'Scholarship Ceremony' },
                    { img: '/images/annual-function.png', label: 'Annual Function' },
                    { img: '/images/pledge.png', label: 'Independence Day' },
                    { img: '/images/prize-ceremony.png', label: 'Prize Distribution' },
                  ].map((a, i) => (
                    <div key={i} className="activity-item">
                      <img src={a.img} alt={a.label} />
                      <div className="activity-label">{a.label}</div>
                    </div>
                  ))}
                </div>
                <Link to="/gallery" className="activity-more">View Full Gallery →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Summer Banner ── */}
      <section className="summer-section">
        <div className="summer-bg-img" style={{ backgroundImage: "url('/images/assembly.png')" }} />
        <div className="summer-overlay" />
        <div className="container summer-content">
          <div className="summer-text">
            <span className="summer-pill">☀️ Limited Seats – Act Fast!</span>
            <h2>Summer Courses 2026 Are Open!</h2>
            <p>Intensive crash courses, NEET/JEE coaching & revision classes for 10th completers and +2 students. Runs June–July 2026.</p>
            <div className="summer-ctas">
              <Link to="/admissions" className="btn-accent btn-lg">Register Now <ArrowRight size={18}/></Link>
              <a href="tel:06725271169" className="btn-glass btn-lg"><Phone size={16}/> 06725 271 169</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-final">
        <div className="container cta-final-inner">
          <div className="cta-final-text">
            <div className="cta-trophy">🏆</div>
            <h2>Join the Best Science College<br />in Eastern Odisha</h2>
            <p>Admissions for 2026–27 are open. Limited seats — apply today and start your transformation journey!</p>
          </div>
          <div className="cta-final-actions">
            <Link to="/admissions" className="btn-accent btn-lg">Apply Now <ArrowRight size={18}/></Link>
            <a href="https://wa.me/919040000000" target="_blank" rel="noreferrer" className="btn-white btn-lg">💬 WhatsApp Us</a>
            <a href="tel:06725271169" className="cta-phone">
              <Phone size={20}/>
              <div><small>Call Admissions</small><strong>06725 271 169</strong></div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
