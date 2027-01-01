import { useMemo, useState } from 'react';
import { CalendarCheck, Clock, Languages } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';

interface DoctorsSectionProps {
  onBookDoctor: (dept: string, doctorName: string) => void;
}

export function DoctorsSection({ onBookDoctor }: DoctorsSectionProps) {
  const [deptFilter, setDeptFilter] = useState<string>('All');

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(DOCTORS.map((d) => d.dept)))],
    []
  );

  const visibleDoctors = useMemo(
    () => (deptFilter === 'All' ? DOCTORS : DOCTORS.filter((d) => d.dept === deptFilter)),
    [deptFilter]
  );

  return (
    <section id="doctors" className="clinic-section">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 16,
        }}
      >
        <div>
          <div className="section-eyebrow">Our team</div>
          <h2>Doctors and specialities</h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Filter doctors by department">
          {departments.map((dept) => {
            const active = dept === deptFilter;
            return (
              <button
                key={dept}
                type="button"
                aria-pressed={active}
                className={`pill-btn pill-btn--sm ${active ? 'pill-btn--primary' : ''}`}
                onClick={() => setDeptFilter(dept)}
              >
                {dept}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card-grid--3">
        {visibleDoctors.map((doc) => (
          <article key={doc.id} className="tactile-card tactile-card--interactive">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'var(--bg-sage-muted)',
                  border: '1.5px solid var(--green-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 800,
                  fontSize: 18,
                  color: 'var(--green-dark)',
                }}
                aria-hidden="true"
              >
                {doc.initials}
              </div>

              <span className={`badge ${doc.availableToday ? 'badge--lime' : 'badge--muted'}`}>
                {doc.availableToday ? 'Available today' : 'Next OPD tomorrow'}
              </span>
            </div>

            <div>
              <h3 style={{ fontSize: 20 }}>{doc.name}</h3>
              <p style={{ color: 'var(--green-muted)', fontWeight: 700, fontSize: 15 }}>
                {doc.dept} · {doc.experience}
              </p>
            </div>

            <p style={{ fontSize: 14 }}>
              {doc.qualifications}
              <br />
              <span style={{ color: 'var(--green-muted)' }}>Reg. No. {doc.regNo}</span>
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, color: 'var(--green-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Clock size={14} aria-hidden="true" />
                {doc.timings}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Languages size={14} aria-hidden="true" />
                {doc.languages}
              </span>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 6 }}>
              <a
                href="#contact"
                className="pill-btn pill-btn--sm"
                style={{ width: '100%' }}
                onClick={() => onBookDoctor(doc.dept, doc.name)}
              >
                <CalendarCheck size={15} aria-hidden="true" />
                Book {doc.dept}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
