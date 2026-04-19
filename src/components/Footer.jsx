import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { SCHOOL_INFO } from "../data/school";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="/images/logo.png"
                alt="Hi Tech Logo"
                style={{
                  width: 50,
                  height: 50,
                  objectFit: "contain",
                  background: "white",
                  borderRadius: 10,
                  padding: 3,
                  flexShrink: 0,
                }}
              />
              <div>
                <div className="footer-logo-name">Hi Tech Science School</div>
                <div className="footer-logo-sub">
                  Higher Secondary School & Degree College
                </div>
              </div>
            </div>
            <p className="footer-desc">
              Tamasoma Jyotirgmaya · CHSE Odisha Affiliated · Best Science
              College in Eastern Odisha. Transforming students since 2008 with
              quality education, discipline, and modern infrastructure.
            </p>
            <div
              style={{
                display: "inline-block",
                background: "var(--accent)",
                color: "white",
                fontSize: "0.72rem",
                fontWeight: 800,
                padding: "5px 14px",
                borderRadius: 100,
                marginBottom: 16,
                letterSpacing: "0.06em",
              }}
            >
              🏆 Best College in Eastern Odisha
            </div>
            <div className="social-links">
              <a
                href={SCHOOL_INFO.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="social-link-btn"
                style={{ background: "#1877f2" }}
              >
                f
              </a>
              <a
                href={SCHOOL_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="social-link-btn"
                style={{
                  background:
                    "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366)",
                }}
              >
                📷
              </a>
              <a
                href={`https://wa.me/919040000000`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="social-link-btn"
                style={{ background: "#25d366" }}
              >
                💬
              </a>
              <a
                href={`tel:${SCHOOL_INFO.phone}`}
                aria-label="Call"
                className="social-link-btn"
              >
                📞
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/courses", label: "Science Courses" },
                { to: "/admissions", label: "Admissions" },
                { to: "/faculty", label: "Faculty" },
                { to: "/facilities", label: "Facilities" },
                { to: "/hall-of-fame", label: "🏆 Hall of Fame" },
                { to: "/result-portal", label: "📊 Result Portal" },
                { to: "/calendar", label: "📅 Academic Calendar" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="footer-col">
            <h4 className="footer-heading">Science Programs</h4>
            <ul className="footer-links">
              <li>
                <Link to="/courses">+2 Science – PCM (JEE Track)</Link>
              </li>
              <li>
                <Link to="/courses">+2 Science – PCB (NEET Track)</Link>
              </li>
              <li>
                <Link to="/courses">+2 Science – PCMB</Link>
              </li>
              <li>
                <Link to="/courses">B.Sc (Hons) Degree</Link>
              </li>
              <li>
                <Link to="/student-life">Summer Crash Courses</Link>
              </li>
              <li>
                <Link to="/student-life">Evening Extra Classes</Link>
              </li>
              <li>
                <Link to="/admissions">Scholarship Programs</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={15} />
                <span>Gayatri Vihar, Kuakhia, Chandipur, Odisha 755051</span>
              </li>
              <li>
                <Phone size={15} />
                <a href="tel:06725271169">06725 271 169</a>
              </li>
              <li>
                <Phone size={15} />
                <a href={`tel:${SCHOOL_INFO.phone2}`}>{SCHOOL_INFO.phone2}</a>
              </li>
              <li>
                <Mail size={15} />
                <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
              </li>
            </ul>
            <a
              href={SCHOOL_INFO.googleMapsLink}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.8)",
                padding: "9px 16px",
                borderRadius: 8,
                fontSize: "0.82rem",
                fontWeight: 600,
                transition: "all 0.2s",
                marginTop: 4,
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              📍 View on Google Maps
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} Hi Tech Science Higher Secondary School
            & Degree College, Kuakhia. All rights reserved. Crafted by{" "}
            <a
              href="https://codecanvax.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: "bold", color: "#beb536" }}
            >
              CodeCanvax
            </a>
          </span>
          <span>Tamasoma Jyotirgmaya 🌟</span>
        </div>
      </div>
    </footer>
  );
}
