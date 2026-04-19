import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/facilities', label: 'Facilities' },
  {
    label: 'Students',
    children: [
      { to: '/student-life', label: 'Student Life' },
      { to: '/hall-of-fame', label: 'Hall of Fame' },
      { to: '/results', label: 'Results & Achievements' },
      { to: '/result-portal', label: 'Result Portal' },
      { to: '/calendar', label: 'Academic Calendar' },
      { to: '/gallery', label: 'Gallery' },
    ],
  },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileStudentsOpen, setMobileStudentsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileStudentsOpen(false);
    setDesktopDropdownOpen(false);
  }, [location]);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-left">🏆 Best Science College in Eastern Odisha · Kuakhia, Jajpur, Odisha</span>
          <div className="topbar-right">
            <a href="tel:06725271169"><Phone size={11} /> 06725 271 169</a>
            <span className="topbar-div">|</span>
            <a href={SCHOOL_INFO.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <span className="topbar-div">|</span>
            <a href={SCHOOL_INFO.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </div>

      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <img src="/images/logo.png" alt="Hi Tech Logo" className="nav-logo-img" />
            <div className="logo-text">
              <span className="logo-main">Hi Tech Science</span>
              <span className="logo-sub">Higher Secondary School & Degree College · Kuakhia</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="nav-links">
            {NAV_LINKS.map((link) => {
              if (link.children) {
                return (
                  <li key={link.label} className="nav-item has-dropdown" ref={dropdownRef}>
                    <button
                      className={`nav-link nav-link-btn${desktopDropdownOpen ? ' active' : ''}`}
                      onClick={() => setDesktopDropdownOpen((v) => !v)}
                      aria-expanded={desktopDropdownOpen}
                    >
                      {link.label} <ChevronDown size={14} className={`chevron${desktopDropdownOpen ? ' rotated' : ''}`} />
                    </button>
                    {desktopDropdownOpen && (
                      <ul className="dropdown-menu">
                        {link.children.map((c) => (
                          <li key={c.to}>
                            <Link to={c.to} className="dropdown-item" onClick={() => setDesktopDropdownOpen(false)}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }
              return (
                <li key={link.to} className="nav-item">
                  <Link
                    to={link.to}
                    className={`nav-link${location.pathname === link.to ? ' active' : ''}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link to="/admissions" className="btn-primary nav-cta">Apply Now</Link>

          <button
            className="menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="mobile-menu">
            {NAV_LINKS.map((link) => {
              if (link.children) {
                return (
                  <div key={link.label}>
                    <button
                      className="mobile-nav-link mobile-group-btn"
                      onClick={() => setMobileStudentsOpen((v) => !v)}
                    >
                      <span>{link.label}</span>
                      <ChevronDown size={16} className={`chevron${mobileStudentsOpen ? ' rotated' : ''}`} />
                    </button>
                    {mobileStudentsOpen && (
                      <div className="mobile-sub-menu">
                        {link.children.map((c) => (
                          <Link
                            key={c.to}
                            to={c.to}
                            className="mobile-nav-link mobile-sub"
                            onClick={() => { setMobileOpen(false); setMobileStudentsOpen(false); }}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link to="/admissions" className="btn-primary mobile-apply-btn" onClick={() => setMobileOpen(false)}>
              Apply Now
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
