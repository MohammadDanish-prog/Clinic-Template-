import { useMemo, useState } from 'react';
import { LayoutGrid, MessageCircle, ReceiptText, Rows3 } from 'lucide-react';
import { AlternateHero } from './components/AlternateHero';
import { BookingSection } from './components/BookingSection';
import { DoctorsSection } from './components/DoctorsSection';
import { Header } from './components/Header';
import { RateListSection, type SlipEntry } from './components/RateListSection';
import { WayfindingBoard } from './components/WayfindingBoard';
import {
  CLINIC_CONFIG,
  type LangIndex,
  PATIENT_INFO,
  RATE_LIST,
  SERVICES,
} from './data/clinicData';

export function App() {
  const [heroVariant, setHeroVariant] = useState<'wayfinding' | 'editorial'>('wayfinding');
  const [selectedDept, setSelectedDept] = useState<string>('General Medicine');
  const [preferredDoctor, setPreferredDoctor] = useState<string>('');
  const [lang, setLang] = useState<LangIndex>(0);
  const [slip, setSlip] = useState<SlipEntry[]>([]);

  const handleToggleItem = (id: number) => {
    setSlip((prev) => {
      const exists = prev.some((e) => e.id === id);
      return exists ? prev.filter((e) => e.id !== id) : [...prev, { id, qty: 1 }];
    });
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setSlip((prev) =>
      prev
        .map((entry) => (entry.id === id ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0)
    );
  };

  const total = useMemo(
    () =>
      slip.reduce((sum, entry) => {
        const item = RATE_LIST.find((r) => r.id === entry.id);
        return sum + (item ? item.price * entry.qty : 0);
      }, 0),
    [slip]
  );

  const slipCount = useMemo(() => slip.reduce((sum, entry) => sum + entry.qty, 0), [slip]);

  const handleBookDepartment = (dept: string) => {
    setSelectedDept(dept);
    setPreferredDoctor('');
  };

  const handleBookDoctor = (dept: string, doctorName: string) => {
    setSelectedDept(dept);
    setPreferredDoctor(doctorName);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header slipCount={slipCount} />

      <main>
        <div className="hero-switcher-bar no-print">
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green-muted)' }}>
            Hero layout:
          </span>
          <div style={{ display: 'flex', gap: 8 }} role="group" aria-label="Switch hero layout">
            <button
              type="button"
              aria-pressed={heroVariant === 'wayfinding'}
              className={`pill-btn pill-btn--sm ${
                heroVariant === 'wayfinding' ? 'pill-btn--primary' : ''
              }`}
              onClick={() => setHeroVariant('wayfinding')}
            >
              <Rows3 size={14} aria-hidden="true" />
              Wayfinding Board
            </button>
            <button
              type="button"
              aria-pressed={heroVariant === 'editorial'}
              className={`pill-btn pill-btn--sm ${
                heroVariant === 'editorial' ? 'pill-btn--primary' : ''
              }`}
              onClick={() => setHeroVariant('editorial')}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              Editorial Split
            </button>
          </div>
        </div>

        {heroVariant === 'wayfinding' ? (
          <WayfindingBoard
            selectedDept={selectedDept}
            onBookDepartment={handleBookDepartment}
          />
        ) : (
          <AlternateHero
            selectedDept={selectedDept}
            onBookDepartment={handleBookDepartment}
          />
        )}

        <section id="about" className="clinic-section clinic-section--sage">
          <div className="section-eyebrow">About us</div>
          <h2>Care built on trust</h2>
          <p style={{ maxWidth: 720, fontSize: 18 }}>{CLINIC_CONFIG.aboutIntro}</p>
          <div className="card-grid">
            {CLINIC_CONFIG.stats.map((stat) => (
              <div key={stat.label} className="tactile-card">
                <h3 style={{ fontSize: 36, color: 'var(--green-dark)' }}>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <DoctorsSection onBookDoctor={handleBookDoctor} />

        <section id="services" className="clinic-section clinic-section--dark">
          <div className="section-eyebrow">What we offer</div>
          <h2>Services and facilities</h2>
          <div className="card-grid">
            {SERVICES.map((service) => (
              <div key={service.id} className="tactile-card">
                <h3 style={{ fontSize: 22 }}>{service.title}</h3>
                <p style={{ fontSize: 15 }}>{service.description}</p>
                <ul
                  style={{
                    margin: '6px 0 0',
                    paddingLeft: 18,
                    fontSize: 14,
                    color: 'var(--green-muted)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  {service.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <RateListSection
          lang={lang}
          onLangChange={setLang}
          slip={slip}
          onToggleItem={handleToggleItem}
          onUpdateQty={handleUpdateQty}
          onClearSlip={() => setSlip([])}
          total={total}
        />

        <section id="info" className="clinic-section clinic-section--sage">
          <div className="section-eyebrow">Patient information</div>
          <h2>Your rights and our policies</h2>
          <div className="card-grid">
            {PATIENT_INFO.map((info) => (
              <div key={info.id} className="tactile-card">
                <h3 style={{ fontSize: 20 }}>{info.title}</h3>
                {info.body.map((line) => (
                  <p key={line} style={{ fontSize: 15 }}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        <BookingSection
          selectedDept={selectedDept}
          onDeptChange={setSelectedDept}
          preferredDoctor={preferredDoctor}
          slip={slip}
          total={total}
          lang={lang}
        />
      </main>

      <footer
        style={{
          background: 'var(--green-dark)',
          color: '#fff',
          padding: '32px 24px',
          textAlign: 'center',
          fontSize: 14,
        }}
      >
        © {CLINIC_CONFIG.year} {CLINIC_CONFIG.name} · Reg. No. {CLINIC_CONFIG.regNo}
      </footer>

      <div className="floating-cta">
        {slipCount > 0 ? (
          <a className="pill-btn pill-btn--lime" href="#rates">
            <ReceiptText size={16} aria-hidden="true" />
            Slip ({slipCount}) · ₹{total}
          </a>
        ) : null}
        <a
          className="pill-btn"
          href="#contact"
          style={{
            background: 'var(--wa-green)',
            color: '#fff',
            borderColor: '#fff',
          }}
        >
          <MessageCircle size={17} aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export default App;
