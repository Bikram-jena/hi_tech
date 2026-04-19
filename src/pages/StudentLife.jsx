import { Link } from 'react-router-dom';
import './PageCommon.css';

const ACTIVITIES = [
  { icon: '👥', title: 'Proctorial Group System', desc: "Each student is assigned to a dedicated faculty mentor in a group of 15-20 students. Weekly reviews, parent communication, and personalized guidance track every student's progress." },
  { icon: '💬', title: 'Discussion Classes', desc: 'Weekly group discussion sessions exploring topics beyond textbooks — current affairs, scientific discoveries, and exam strategies to build critical thinking.' },
  { icon: '🌙', title: 'Evening Extra Classes', desc: 'Daily evening sessions from 6–8 PM with dedicated faculty for students who need additional attention, doubt clearing, and extra practice.' },
  { icon: '🎤', title: 'Seminars & Workshops', desc: 'Regular seminars by guest lecturers, alumni, and industry experts on career guidance, NEET/JEE strategies, and personal development.' },
  { icon: '🎭', title: 'Annual Function', desc: 'Grand annual cultural event with music, dance, drama, and prize-giving ceremony. A much-loved highlight attended by students, parents and faculty.' },
  { icon: '🏏', title: 'Sports & Athletics', desc: 'Cricket, volleyball, football, kabaddi and athletics. Annual sports meet with inter-house competitions builds teamwork and physical fitness.' },
  { icon: '🔬', title: 'Science Exhibition', desc: 'Annual science fair showcasing innovative student projects. Winners represent Hi Tech at district and state level competitions.' },
  { icon: '🏞️', title: 'Outings & Picnics', desc: 'Annual educational tours, industrial visits, science excursions and picnics for a balanced student life beyond academics.' },
  { icon: '📸', title: 'Photography & Clubs', desc: 'Science club, quiz club, literary society and cultural groups help students discover and develop hobbies alongside studies.' },
];

const SUMMER = [
  { icon: '📚', title: 'Intensive Revision', desc: 'Full syllabus revision covering all chapters for 10th and +2 students' },
  { icon: '📝', title: 'Mock Tests', desc: 'Regular mock exams with detailed feedback and performance analysis' },
  { icon: '🎯', title: 'NEET/JEE Crash Courses', desc: 'Focused crash programs for competitive exam aspirants' },
  { icon: '💻', title: 'Digital Skills', desc: 'Basic computer, MS Office and internet skills workshops' },
  { icon: '🗣️', title: 'Communication Skills', desc: 'English speaking, presentation and soft-skills training' },
  { icon: '🧘', title: 'Yoga & Wellness', desc: 'Morning yoga sessions for mental and physical well-being during exams' },
];

export default function StudentLife() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #1a4d8f 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Campus Life</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Student Life at Hi Tech</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Beyond academics — holistic growth, mentorship, discipline, and lifelong memories</p>
          </div>
        </div>
      </section>

      {/* Real campus photos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: 220 }}>
        {['/images/assembly.png', '/images/annual-function.png', '/images/pledge.png', '/images/scholarship-event.png'].map((img, i) => (
          <div key={i} style={{ overflow: 'hidden', position: 'relative' }}>
            <img src={img} alt="Campus" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} onMouseOver={e => e.target.style.transform = 'scale(1.07)'} onMouseOut={e => e.target.style.transform = ''} />
          </div>
        ))}
      </div>

      {/* Activities */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Activities & Programs</span>
            <h2 className="section-title">Life Beyond Textbooks</h2>
            <div className="divider-accent" />
            <p className="section-subtitle" style={{ marginTop: 16 }}>Every student gets opportunities to grow, lead, and discover their passion beyond the classroom</p>
          </div>
          <div className="grid-3" style={{ gap: 20 }}>
            {ACTIVITIES.map((s, i) => (
              <div key={i} className={`sl-card animate-fadeUp delay-${(i % 3) + 1}`}>
                <div className="sl-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proctorial System */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="two-col-layout">
            <div className="animate-slideLeft">
              <span className="section-tag">Mentorship System</span>
              <h2 className="section-title">Proctorial Group System</h2>
              <div className="divider-accent" style={{ margin: '12px 0 20px', marginLeft: 0 }} />
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 16 }}>
                The Proctorial Group System is Hi Tech's most powerful tool for student success. Each student is placed in a group of 15–20 peers under a dedicated faculty proctor. The proctor meets the group weekly, tracks academic performance, addresses personal concerns, and communicates with parents regularly.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 20 }}>
                This personalized attention is what transforms average students into toppers. No student is left behind. Every student's progress is monitored monthly through our exam system, and the proctor steps in immediately if performance dips.
              </p>
              {['Weekly group meetings with faculty proctor', 'Monthly performance tracking via exam system', 'Regular parent-teacher communication', 'Career counseling and stream guidance', 'Personal mentorship for weaker students'].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'center' }}>
                  <span style={{ color: 'var(--green)', fontWeight: 800, fontSize: '1rem', flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
            <div className="animate-slideRight">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[['15–20', 'Students per group', '👥'], ['Weekly', 'Group meetings', '📅'], ['100%', 'Student coverage', '✅'], ['24/7', 'Faculty reachable', '📞']].map(([v, l, ic]) => (
                  <div key={l} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: 24, textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{ic}</div>
                    <div style={{ fontSize: '1.4rem', fontWeight: 700, fontFamily: "'Playfair Display', serif", color: 'var(--primary)', marginBottom: 4 }}>{v}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{l}</div>
                  </div>
                ))}
              </div>
              <img src="/images/parent-meeting.png" alt="Parent Teacher Meeting" style={{ width: '100%', borderRadius: 14, marginTop: 16, boxShadow: 'var(--shadow-md)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Summer Courses */}
      <section className="section-pad" style={{ background: 'linear-gradient(135deg, #fffbeb, #fef3c7, #fffbeb)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag" style={{ background: '#fde68a', color: '#92400e', border: '1px solid #fbbf24' }}>☀️ Running Now – June/July 2026</span>
            <h2 className="section-title">Summer Courses 2026</h2>
            <div className="divider-accent" style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-light))' }} />
            <p className="section-subtitle" style={{ marginTop: 16 }}>Intensive summer programs for 10th completers and current +2 students — last seats filling fast!</p>
          </div>
          <div className="grid-3" style={{ gap: 18 }}>
            {SUMMER.map((s, i) => (
              <div key={i} className={`card animate-scaleIn delay-${(i % 3) + 1}`} style={{ padding: 24, borderTop: '3px solid var(--accent)' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans'", fontSize: '0.95rem', marginBottom: 6 }}>{s.title}</h3>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/admissions" className="btn-accent btn-lg">Register for Summer Course</Link>
          </div>
        </div>
      </section>

      {/* Events Gallery */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Events</span>
            <h2 className="section-title">Life at Hi Tech in Photos</h2>
            <div className="divider-accent" />
          </div>
          <div className="gallery-grid">
            {[
              { img: '/images/annual-function.png', label: 'Annual Cultural Function', large: true },
              { img: '/images/prize-ceremony.png', label: 'Prize Giving Ceremony' },
              { img: '/images/flag-hoisting-1.png', label: 'Flag Hoisting – National Day' },
              { img: '/images/puja-1.png', label: 'Saraswati Puja Celebration', large: true },
              { img: '/images/event-seminar.png', label: 'Seminar Session' },
              { img: '/images/puja-2.png', label: 'School Puja Ceremony' },
            ].map((item, i) => (
              <div key={i} className={`gallery-item ${item.large ? 'large' : ''}`} style={{ padding: 0, background: '#e0eaff' }}>
                <img src={item.img} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} onMouseOver={e => e.target.style.transform = 'scale(1.05)'} onMouseOut={e => e.target.style.transform = ''} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(0deg, rgba(0,0,0,0.65), transparent)', color: 'white', padding: '18px 14px 10px', fontSize: '0.78rem', fontWeight: 600 }}>{item.label}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link to="/gallery" className="btn-outline">View Full Gallery</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
