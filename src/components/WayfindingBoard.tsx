import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowDown, ArrowRight, Clock, MapPin, Search } from 'lucide-react';
import { CLINIC_CONFIG, WAYFINDING_ITEMS } from '../data/clinicData';

interface WayfindingBoardProps {
  selectedDept: string;
  onBookDepartment: (dept: string) => void;
}

export function WayfindingBoard({ selectedDept, onBookDepartment }: WayfindingBoardProps) {
  const [activeId, setActiveId] = useState<string>(WAYFINDING_ITEMS[0].id);
  const [symptomQuery, setSymptomQuery] = useState('');

  const filteredWays = useMemo(() => {
    const q = symptomQuery.trim().toLowerCase();
    if (!q) return WAYFINDING_ITEMS;
    return WAYFINDING_ITEMS.filter(
      (item) =>
        item.need.toLowerCase().includes(q) ||
        item.dept.toLowerCase().includes(q) ||
        item.tags.some((t) => t.includes(q))
    );
  }, [symptomQuery]);

  const activeItem =
    WAYFINDING_ITEMS.find((w) => w.id === activeId) ?? filteredWays[0] ?? WAYFINDING_ITEMS[0];

  return (
    <section id="home" className="clinic-section hero-section">
      <div className="hero-top">
        <div className="hero-title-wrap">
          <span className="section-eyebrow">{CLINIC_CONFIG.tagline}</span>
          <h1 className="hero-title">Find your way to the right doctor</h1>
          <p style={{ fontSize: 19, maxWidth: 580 }}>
            Choose what brings you in. We’ll show you the exact room, floor, and how to prepare.
          </p>
        </div>

        <aside className="sos-box" aria-label="Emergency notice">
          <AlertTriangle size={22} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div>
            <strong>Chest pain, trouble breathing or heavy bleeding?</strong>
            <p style={{ fontSize: 14, marginTop: 4 }}>
              Don’t book online. Call <strong>{CLINIC_CONFIG.emergencyPhone}</strong> or walk into
              Emergency Triage immediately.
            </p>
          </div>
        </aside>
      </div>

      <div className="wayfinding-board" role="region" aria-label="Department wayfinding board">
        <div className="way-search-bar">
          <Search size={18} style={{ opacity: 0.75, flexShrink: 0 }} aria-hidden="true" />
          <input
            type="search"
            className="way-search-input"
            aria-label="Filter symptoms or departments"
            placeholder="Type a symptom or department (e.g. fever, child, X-ray, knee)…"
            value={symptomQuery}
            onChange={(e) => setSymptomQuery(e.target.value)}
          />
          {symptomQuery ? (
            <button
              type="button"
              onClick={() => setSymptomQuery('')}
              style={{
                background: 'transparent',
                border: 0,
                color: '#fff',
                cursor: 'pointer',
                fontSize: 13,
                textDecoration: 'underline',
              }}
            >
              Reset
            </button>
          ) : null}
        </div>

        {filteredWays.length === 0 ? (
          <div style={{ padding: '24px 20px', fontSize: 16 }}>
            No matching symptom found. Try General Medicine or clear the search.
          </div>
        ) : (
          filteredWays.map((item) => {
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                className="way-row"
                aria-pressed={isSelected}
                onClick={() => setActiveId(item.id)}
              >
                <span>{item.need}</span>
                <strong className="way-dept">{item.dept}</strong>
                <span className="way-row-meta">
                  <span>{item.room}</span>
                  <span style={{ fontSize: 12, opacity: 0.78 }}>{item.floor}</span>
                </span>
                <span aria-hidden="true" style={{ display: 'inline-flex', justifyContent: 'flex-end' }}>
                  {isSelected ? <ArrowDown size={20} /> : <ArrowRight size={20} />}
                </span>
              </button>
            );
          })
        )}

        <div className="way-dest-panel" aria-live="polite">
          <div style={{ flex: '1 1 420px' }}>
            <div className="way-dest-badges">
              <span className="badge badge--lime">
                <MapPin size={13} aria-hidden="true" />
                {activeItem.floor} · {activeItem.room}
              </span>
              <span className="badge">
                <Clock size={13} aria-hidden="true" />
                {activeItem.waitTime}
              </span>
              <span className="badge badge--muted">OPD: {activeItem.hours}</span>
            </div>
            <h3 style={{ fontSize: 26, color: 'var(--green-dark)' }}>{activeItem.dept}</h3>
            <p style={{ marginTop: 4 }}>{activeItem.tip}</p>
          </div>

          <a
            href="#contact"
            className="pill-btn pill-btn--primary"
            onClick={() => onBookDepartment(activeItem.dept)}
          >
            {selectedDept === activeItem.dept
              ? `Selected: ${activeItem.dept}`
              : `Book ${activeItem.dept}`}
          </a>
        </div>
      </div>

      <p style={{ fontSize: 14, color: 'var(--green-muted)' }}>
        This board guides you to the right clinic department. It does not diagnose medical
        conditions.
      </p>
    </section>
  );
}
