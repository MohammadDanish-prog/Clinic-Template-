import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_CONFIG, DEPARTMENTS, DOCTORS, WAYFINDING_ITEMS } from '../data/clinicData';

interface AlternateHeroProps {
  selectedDept: string;
  onBookDepartment: (dept: string) => void;
}

export function AlternateHero({ selectedDept, onBookDepartment }: AlternateHeroProps) {
  const [quickDept, setQuickDept] = useState<string>(selectedDept || DEPARTMENTS[0]);

  const availableTodayCount = DOCTORS.filter((d) => d.availableToday).length;
  const activeWay =
    WAYFINDING_ITEMS.find((w) => w.dept === quickDept) ?? WAYFINDING_ITEMS[0];

  return (
    <section id="home" className="clinic-section hero-section">
      <div className="alt-hero-grid">
        <div className="alt-hero-copy">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span className="badge badge--lime">
              <Clock size={13} aria-hidden="true" />
              Open Today · 8:00 AM – 8:30 PM
            </span>
            <span className="badge">
              <Stethoscope size={13} aria-hidden="true" />
              {availableTodayCount} specialists in today
            </span>
          </div>

          <h1 className="hero-title">
            Honest medical care, without the clinic guesswork
          </h1>

          <p style={{ fontSize: 19, maxWidth: 540 }}>
            Walk in for same-day OPD consultations, ground-floor diagnostics, and upfront
            transparent pricing — all in one calm, accessible space.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 4 }}>
            <a
              href="#contact"
              className="pill-btn pill-btn--primary"
              onClick={() => onBookDepartment(quickDept)}
            >
              <CalendarCheck size={18} aria-hidden="true" />
              Book Appointment
            </a>
            <a href="#rates" className="pill-btn">
              Check Rate List
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 22px',
              paddingTop: 8,
              fontSize: 14,
              color: 'var(--green-muted)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={16} color="var(--green-dark)" aria-hidden="true" />
              Zero hidden fees
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={16} color="var(--green-dark)" aria-hidden="true" />
              Shivajinagar, Pune
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="tactile-card" style={{ background: 'var(--green-dark)', color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span className="section-eyebrow" style={{ color: 'var(--lime)' }}>
                Quick Department Finder
              </span>
              <span className="badge badge--lime">
                {activeWay.floor} · {activeWay.room}
              </span>
            </div>

            <label className="field-label" style={{ color: '#fff' }}>
              What do you need help with?
              <select
                className="field-input"
                value={quickDept}
                onChange={(e) => setQuickDept(e.target.value)}
              >
                {WAYFINDING_ITEMS.map((item) => (
                  <option key={item.id} value={item.dept}>
                    {item.dept} — {item.need}
                  </option>
                ))}
              </select>
            </label>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid var(--green-muted)',
                borderRadius: 14,
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, opacity: 0.9 }}>
                <span>OPD: {activeWay.hours}</span>
                <span>{activeWay.waitTime}</span>
              </div>
              <p style={{ fontSize: 14 }}>{activeWay.tip}</p>
            </div>

            <a
              href="#contact"
              className="pill-btn pill-btn--lime"
              onClick={() => onBookDepartment(quickDept)}
            >
              Book {quickDept}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <aside className="sos-box" style={{ maxWidth: 'none' }} aria-label="Emergency notice">
            <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div style={{ fontSize: 14 }}>
              <strong>Chest pain, trouble breathing or heavy bleeding?</strong>{' '}
              Call <strong>{CLINIC_CONFIG.emergencyPhone}</strong> or walk into Emergency Triage
              immediately.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
