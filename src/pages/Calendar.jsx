import { useState } from 'react';
import { CALENDAR_EVENTS } from '../data/school';
import './PageCommon.css';

const TYPE_CONFIG = {
  exam: { color: '#e8a020', bg: '#fef3c7', label: 'Exam' },
  holiday: { color: '#2d8a4e', bg: '#d4f4e2', label: 'Holiday' },
  event: { color: '#7c3aed', bg: '#ede9fe', label: 'Event' },
  sports: { color: '#0891b2', bg: '#e0f7fa', label: 'Sports' },
  academic: { color: '#1a4d8f', bg: '#e0eaff', label: 'Academic' },
};

const MONTHS_2026 = [
  { name: 'July 2026', key: '2026-07' },
  { name: 'August 2026', key: '2026-08' },
  { name: 'September 2026', key: '2026-09' },
  { name: 'October 2026', key: '2026-10' },
  { name: 'November 2026', key: '2026-11' },
  { name: 'December 2026', key: '2026-12' },
  { name: 'January 2027', key: '2027-01' },
  { name: 'February 2027', key: '2027-02' },
  { name: 'March 2027', key: '2027-03' },
  { name: 'April 2027', key: '2027-04' },
  { name: 'May 2027', key: '2027-05' },
];

export default function Calendar() {
  const [activeMonth, setActiveMonth] = useState('2026-07');
  const [activeType, setActiveType] = useState('all');

  const filtered = CALENDAR_EVENTS.filter(e =>
    e.date.startsWith(activeMonth) && (activeType === 'all' || e.type === activeType)
  );

  const allForMonth = CALENDAR_EVENTS.filter(e => e.date.startsWith(activeMonth));

  return (
    <main>
      <section className="page-hero" style={{ background: 'linear-gradient(135deg, #1a4d8f 0%, #7c3aed 100%)' }}>
        <div className="container">
          <div className="page-hero-content">
            <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>Academic Year 2026–27</span>
            <h1 style={{ color: 'white', fontSize: 'clamp(2rem,4vw,3rem)' }}>📅 Academic Calendar</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>All important dates — exams, holidays, events, sports, and more</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          {/* Legend */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32, justifyContent: 'center' }}>
            <button
              onClick={() => setActiveType('all')}
              style={{ padding: '7px 18px', borderRadius: 100, border: `2px solid ${activeType === 'all' ? 'var(--primary)' : 'var(--border)'}`, background: activeType === 'all' ? 'var(--primary)' : 'white', color: activeType === 'all' ? 'white' : 'var(--text-secondary)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
            >
              All Events
            </button>
            {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                style={{ padding: '7px 18px', borderRadius: 100, border: `2px solid ${activeType === type ? cfg.color : 'var(--border)'}`, background: activeType === type ? cfg.color : 'white', color: activeType === type ? 'white' : cfg.color, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
              >
                {cfg.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 28, alignItems: 'start' }}>
            {/* Month Selector */}
            <div style={{ background: 'var(--bg-alt)', borderRadius: 16, padding: 16, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 12, padding: '0 8px' }}>Select Month</div>
              {MONTHS_2026.map(m => {
                const count = CALENDAR_EVENTS.filter(e => e.date.startsWith(m.key)).length;
                return (
                  <button
                    key={m.key}
                    onClick={() => setActiveMonth(m.key)}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: '10px 12px', borderRadius: 10, border: 'none', background: activeMonth === m.key ? 'var(--primary)' : 'transparent', color: activeMonth === m.key ? 'white' : 'var(--text-secondary)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', fontWeight: activeMonth === m.key ? 700 : 500, cursor: 'pointer', transition: 'all 0.2s', marginBottom: 2, textAlign: 'left' }}
                  >
                    <span>{m.name}</span>
                    {count > 0 && <span style={{ background: activeMonth === m.key ? 'rgba(255,255,255,0.25)' : '#e0eaff', color: activeMonth === m.key ? 'white' : 'var(--primary)', fontSize: '0.7rem', fontWeight: 700, padding: '2px 7px', borderRadius: 100 }}>{count}</span>}
                  </button>
                );
              })}
            </div>

            {/* Events */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans'", fontSize: '1.1rem' }}>{MONTHS_2026.find(m => m.key === activeMonth)?.name}</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{allForMonth.length} events this month</span>
              </div>
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📭</div>
                  <p>No {activeType !== 'all' ? activeType : ''} events this month</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {filtered.map((evt, i) => {
                    const cfg = TYPE_CONFIG[evt.type] || TYPE_CONFIG.academic;
                    const day = new Date(evt.date).getDate();
                    return (
                      <div key={i} className="card animate-fadeUp" style={{ padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'center', animationDelay: `${i * 0.05}s` }}>
                        <div style={{ width: 52, height: 52, background: cfg.bg, border: `2px solid ${cfg.color}22`, borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: cfg.color, fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>{day}</span>
                          <span style={{ fontSize: '0.6rem', color: cfg.color, fontWeight: 600 }}>{new Date(evt.date).toLocaleString('default', { month: 'short' })}</span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: 4 }}>{evt.title}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ background: cfg.bg, color: cfg.color, fontSize: '0.7rem', fontWeight: 700, padding: '2px 10px', borderRadius: 100 }}>{cfg.label}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(evt.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Full year overview */}
          <div style={{ marginTop: 48 }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans'", marginBottom: 20, textAlign: 'center' }}>Full Academic Year 2026–27 Overview</h3>
            <div className="grid-3" style={{ gap: 16 }}>
              {MONTHS_2026.map(m => {
                const monthEvents = CALENDAR_EVENTS.filter(e => e.date.startsWith(m.key));
                return (
                  <button key={m.key} onClick={() => { setActiveMonth(m.key); setActiveType('all'); window.scrollTo(0, 0); }} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left', boxShadow: 'var(--shadow-sm)' }}
                    onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                    onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
                    <div style={{ fontWeight: 700, marginBottom: 10, fontSize: '0.9rem' }}>{m.name}</div>
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                      {monthEvents.map((e, i) => {
                        const cfg = TYPE_CONFIG[e.type] || TYPE_CONFIG.academic;
                        return <span key={i} style={{ background: cfg.bg, color: cfg.color, fontSize: '0.66rem', fontWeight: 600, padding: '2px 7px', borderRadius: 100 }}>{e.title.length > 20 ? e.title.slice(0, 18) + '…' : e.title}</span>;
                      })}
                      {monthEvents.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>No events</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
