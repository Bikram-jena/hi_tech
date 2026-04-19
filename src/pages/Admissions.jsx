import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { ADMISSION_STEPS } from '../data/school';
import './PageCommon.css';

const FAQS = [
  { q: 'When does the admission process start?', a: 'Admissions for the 2026–27 session are already open. The last date for form submission is typically August 15th. However, summer course admissions are open until June 30, 2026.' },
  { q: 'What documents are required for admission?', a: '10th Board Marksheet, Transfer Certificate (TC), Migration Certificate (if applicable), Aadhar Card, 4 passport-sized photos, and residence proof.' },
  { q: 'Is there a scholarship available?', a: 'Yes, we offer merit-based scholarships for students scoring above 80% in their 10th board exams. Government scholarships like PRERANA and OBC/SC/ST scholarships are also facilitated.' },
  { q: 'What are the available streams in +2?', a: 'We offer three streams: Science (PCM and PCB), Commerce (with and without Math), and Arts/Humanities — all affiliated to CHSE Odisha.' },
  { q: 'Is hostel facility available?', a: 'Yes, separate hostel facilities are available for boys and girls with mess, Wi-Fi, and 24/7 security. Contact the admission office for hostel fee details.' },
  { q: 'Can I apply online?', a: 'You can download the form from our website and submit it physically at the admission office. Online submission via WhatsApp is also accepted for preliminary registration.' },
];

export default function Admissions() {
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #2d8a4e 0%, #1a6636 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>Admissions 2026–27</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Join Hi Tech Today</h1>
            <p style={{ color: 'rgba(255,255,255,0.85)' }}>Applications are now open. Secure your seat before it's too late!</p>
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">How It Works</span>
            <h2 className="section-title">Admission Process</h2>
            <div className="divider-accent" />
          </div>
          <div style={{ display: 'flex', gap: 0, overflowX: 'auto', paddingBottom: 10 }}>
            {ADMISSION_STEPS.map((s, i) => (
              <div key={i} className={`step-card animate-fadeUp delay-${i + 1}`}>
                <div className="step-num">{s.step}</div>
                {i < ADMISSION_STEPS.length - 1 && <div style={{ position: 'absolute', top: 26, left: 'calc(50% + 26px)', right: 'calc(-50% + 26px)', height: 2, background: 'var(--border)' }} />}
                <div className="step-body">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + Documents */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 28 }}>
            <div className="card" style={{ padding: 32 }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '1.5rem' }}>📋</span> Eligibility Criteria
              </h3>
              {[
                { stream: '+2 Science', crit: '10th pass with minimum 50% marks. PCM requires Math as subject.' },
                { stream: '+2 Commerce', crit: '10th pass with minimum 45% marks.' },
                { stream: '+2 Arts', crit: '10th pass (any percentage). Open to all students.' },
                { stream: 'Degree Programs', crit: '+2 pass from recognized board in relevant stream.' },
              ].map((e, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                  <CheckCircle size={18} color="#2d8a4e" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 3 }}>{e.stream}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{e.crit}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: 32 }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '1.5rem' }}>📁</span> Documents Required
              </h3>
              {[
                '10th Board Marksheet (Original + 2 copies)',
                'Transfer Certificate (TC) from previous school',
                'Migration Certificate (if from outside Odisha)',
                'Aadhar Card / Birth Certificate',
                '4 Recent Passport-size Photographs',
                'Residence / Domicile Certificate',
                'Caste Certificate (if applicable for reservation)',
                'Income Certificate (for scholarship applicants)',
              ].map((doc, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                  <FileText size={15} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section className="section-pad bg-white">
        <div className="container">
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div className="section-header">
              <span className="section-tag">Enquiry Form</span>
              <h2 className="section-title">Apply / Enquire Now</h2>
              <div className="divider-accent" />
            </div>
            <div className="admission-form">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 16 }}>✅</div>
                  <h3 style={{ color: 'var(--green)', marginBottom: 10 }}>Application Submitted!</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Thank you for your enquiry. Our admission team will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <div className="form-group"><label>Full Name *</label><input type="text" required placeholder="Your full name" /></div>
                    <div className="form-group"><label>Mobile Number *</label><input type="tel" required placeholder="+91 XXXXX XXXXX" /></div>
                    <div className="form-group"><label>Email Address</label><input type="email" placeholder="your@email.com" /></div>
                    <div className="form-group"><label>Date of Birth</label><input type="date" /></div>
                    <div className="form-group">
                      <label>Applying For *</label>
                      <select required>
                        <option value="">Select Program</option>
                        <option>+2 Science (PCM)</option>
                        <option>+2 Science (PCB)</option>
                        <option>+2 Commerce</option>
                        <option>+2 Arts</option>
                        <option>B.A. Degree</option>
                        <option>B.Com Degree</option>
                        <option>B.Sc Degree</option>
                        <option>Summer Course</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>10th Score (%)</label>
                      <input type="number" min="0" max="100" placeholder="e.g. 78" />
                    </div>
                    <div className="form-group"><label>Father's Name</label><input type="text" placeholder="Father's full name" /></div>
                    <div className="form-group"><label>Father's Mobile</label><input type="tel" placeholder="+91 XXXXX XXXXX" /></div>
                    <div className="form-group full"><label>Current Address</label><input type="text" placeholder="Village / Town, District, State" /></div>
                    <div className="form-group full"><label>Any Message / Query</label><textarea placeholder="Any specific questions or requirements..." /></div>
                  </div>
                  <div style={{ marginTop: 24, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                    <button type="submit" className="btn-primary btn-lg">Submit Application</button>
                    <a href={`https://wa.me/919040000000?text=I want to enquire about admission at Hi Tech School`} target="_blank" rel="noreferrer" className="btn-accent btn-lg">
                      💬 WhatsApp Instead
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="section-pad" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Fee Details</span>
            <h2 className="section-title">Fee Structure 2026–27</h2>
            <div className="divider-accent" />
          </div>
          <div style={{ overflowX: 'auto', maxWidth: 800, margin: '0 auto' }}>
            <table className="fee-table" style={{ borderRadius: 12, overflow: 'hidden' }}>
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Admission Fee</th>
                  <th>Tuition Fee (Annual)</th>
                  <th>Total (Approx)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['+2 Science', '₹1,500', '₹8,000 – ₹12,000', '₹9,500 – ₹13,500'],
                  ['+2 Commerce', '₹1,200', '₹6,000 – ₹9,000', '₹7,200 – ₹10,200'],
                  ['+2 Arts', '₹1,000', '₹5,000 – ₹7,000', '₹6,000 – ₹8,000'],
                  ['B.A. Degree', '₹2,000', '₹10,000', '₹12,000'],
                  ['B.Com Degree', '₹2,000', '₹12,000', '₹14,000'],
                  ['B.Sc Degree', '₹2,500', '₹18,000', '₹20,500'],
                ].map((row, i) => (
                  <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 12, textAlign: 'center' }}>
              * Fees are approximate. Contact the admission office for the exact fee breakdown. Scholarship deductions may apply.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="divider-accent" />
          </div>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            {FAQS.map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
                {openFaq === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
