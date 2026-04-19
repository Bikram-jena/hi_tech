import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';
import './PageCommon.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 4000); };

  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #1a4d8f 0%, #0f3265 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Get in Touch</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>Contact Us</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>We're here to help with admissions, queries, and more</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <div className="contact-grid">
            <div>
              <div className="contact-info-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
                  <img src="/images/logo.png" alt="Logo" style={{ width: 52, height: 52, objectFit: 'contain', background: 'white', borderRadius: 10, padding: 3 }} />
                  <div>
                    <h3 style={{ color: 'white', fontSize: '1rem', marginBottom: 2 }}>Hi Tech Science School</h3>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)' }}>Best College in Eastern Odisha</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon"><MapPin size={18} /></div>
                  <div className="contact-item-text">
                    <span>Address</span>
                    <span>Gayatri Vihar, Kuakhia, Chandipur, Odisha 755051</span>
                    <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>Plus Code: R59X+FC Chandipur, Odisha</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon"><Phone size={18} /></div>
                  <div className="contact-item-text">
                    <span>Phone</span>
                    <a href="tel:06725271169">06725 271 169</a>
                    <a href={`tel:${SCHOOL_INFO.phone2}`}>{SCHOOL_INFO.phone2}</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon"><Mail size={18} /></div>
                  <div className="contact-item-text">
                    <span>Email</span>
                    <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon"><Clock size={18} /></div>
                  <div className="contact-item-text">
                    <span>Hours</span>
                    <span>Open 24 Hours (Campus)</span>
                    <span>Office: Mon–Sat 8AM–5PM</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                <a href="https://wa.me/919040000000" target="_blank" rel="noreferrer" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#25d366', color: 'white', padding: '12px 16px', borderRadius: 10, fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: '0.88rem', transition: 'all 0.2s', textDecoration: 'none' }}>
                  💬 WhatsApp
                </a>
                <a href={SCHOOL_INFO.facebook} target="_blank" rel="noreferrer" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#1877f2', color: 'white', padding: '12px 16px', borderRadius: 10, fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: '0.88rem', transition: 'all 0.2s', textDecoration: 'none' }}>
                  👍 Facebook
                </a>
                <a href={SCHOOL_INFO.instagram} target="_blank" rel="noreferrer" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', color: 'white', padding: '12px 16px', borderRadius: 10, fontFamily: "'Plus Jakarta Sans'", fontWeight: 600, fontSize: '0.88rem', transition: 'all 0.2s', textDecoration: 'none' }}>
                  📷 Instagram
                </a>
              </div>
            </div>

            <div>
              <div className="admission-form">
                <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 6 }}>Send Us a Message</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 24 }}>Fill the form and we'll respond within 24 hours.</p>
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: 16 }}>✅</div>
                    <h3 style={{ color: 'var(--green)' }}>Message Sent!</h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <div className="form-group"><label>Your Name *</label><input type="text" required placeholder="Full name" /></div>
                      <div className="form-group"><label>Mobile Number *</label><input type="tel" required placeholder="+91 XXXXX XXXXX" /></div>
                      <div className="form-group"><label>Email Address</label><input type="email" placeholder="your@email.com" /></div>
                      <div className="form-group"><label>Enquiry Type</label>
                        <select>
                          <option>Admission Enquiry</option>
                          <option>Fee Details</option>
                          <option>Hostel Information</option>
                          <option>Faculty Information</option>
                          <option>Summer Course</option>
                          <option>Result Query</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="form-group full"><label>Your Message *</label><textarea required placeholder="Write your message or query..." style={{ minHeight: 120 }} /></div>
                    </div>
                    <button type="submit" className="btn-primary btn-lg" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}>
                      <Send size={16} /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Google Maps Embed */}
      <section style={{ padding: '0 0 60px', background: 'white' }}>
        <div className="container">
          <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 16, textAlign: 'center' }}>Find Us on Map</h3>
          <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.0!2d86.1960174!3d20.8187349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1959a17b8dad4d%3A0x5cedd7986f9985ea!2sHi%20Tech%20%2B2%20Science%20College%2Ckuakhia!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hi Tech Science School Location"
            />
          </div>
          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <a href={SCHOOL_INFO.googleMapsLink} target="_blank" rel="noreferrer" className="btn-primary" style={{ display: 'inline-flex' }}>
              <MapPin size={16} /> Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
