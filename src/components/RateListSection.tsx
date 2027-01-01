import { useMemo, useState } from 'react';
import { Check, Minus, Plus, Printer, RotateCcw, Search, Trash2 } from 'lucide-react';
import {
  LANGUAGES,
  type LangIndex,
  RATE_CATEGORIES,
  RATE_LIST,
  type RateCategory,
  UI_COPY,
} from '../data/clinicData';

export interface SlipEntry {
  id: number;
  qty: number;
}

interface RateListSectionProps {
  lang: LangIndex;
  onLangChange: (lang: LangIndex) => void;
  slip: SlipEntry[];
  onToggleItem: (id: number) => void;
  onUpdateQty: (id: number, delta: number) => void;
  onClearSlip: () => void;
  total: number;
}

export function RateListSection({
  lang,
  onLangChange,
  slip,
  onToggleItem,
  onUpdateQty,
  onClearSlip,
  total,
}: RateListSectionProps) {
  const [category, setCategory] = useState<RateCategory>('All');
  const [query, setQuery] = useState('');

  const filteredRates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RATE_LIST.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.names.some((n) => n.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const slipItems = useMemo(
    () =>
      slip
        .map((entry) => {
          const item = RATE_LIST.find((r) => r.id === entry.id);
          return item ? { ...item, qty: entry.qty } : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [slip]
  );

  return (
    <section id="rates" className="clinic-section">
      <div
        className="no-print"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 16,
        }}
      >
        <div>
          <div className="section-eyebrow">Transparent pricing</div>
          <h2>{UI_COPY.rateHeading[lang]}</h2>
        </div>

        <div style={{ display: 'flex', gap: 8 }} role="group" aria-label="Rate list language">
          {LANGUAGES.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                aria-pressed={active}
                className={`pill-btn pill-btn--sm ${active ? 'pill-btn--primary' : ''}`}
                onClick={() => onLangChange(l.code)}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="no-print" style={{ position: 'relative' }}>
        <Search
          size={18}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--green-muted)',
            pointerEvents: 'none',
          }}
        />
        <input
          type="search"
          className="field-input"
          style={{ paddingLeft: 42 }}
          aria-label="Search rates"
          placeholder={UI_COPY.searchPlaceholder[lang]}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Filter by category">
        {RATE_CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              className={`pill-btn pill-btn--sm ${active ? 'pill-btn--primary' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="rates-layout">
        <div className="rates-list-col no-print">
          {filteredRates.length === 0 ? (
            <p role="status" style={{ padding: '16px 0', color: 'var(--green-muted)' }}>
              No service matches “{query}”. Try another word or choose All.
            </p>
          ) : (
            filteredRates.map((item) => {
              const inSlip = slip.find((s) => s.id === item.id);
              const isSelected = Boolean(inSlip);
              return (
                <button
                  key={item.id}
                  type="button"
                  className="rate-row"
                  aria-pressed={isSelected}
                  onClick={() => onToggleItem(item.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 999,
                        border: '1.5px solid var(--green-dark)',
                        background: isSelected ? 'var(--green-dark)' : '#fff',
                        color: isSelected ? '#fff' : 'var(--green-dark)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    >
                      {isSelected ? <Check size={15} /> : <Plus size={15} />}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600 }}>{item.names[lang]}</div>
                      <div style={{ fontSize: 13, color: 'var(--green-muted)' }}>
                        {item.category}
                        {item.note ? ` · ${item.note[lang]}` : ''}
                      </div>
                    </div>
                  </div>
                  <strong style={{ fontSize: 17, whiteSpace: 'nowrap' }}>₹{item.price}</strong>
                </button>
              );
            })
          )}
        </div>

        <aside className="visit-slip" aria-live="polite" aria-label="Estimated visit slip">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20 }}>{UI_COPY.slipTitle[lang]}</h3>
            {slipItems.length > 0 ? (
              <button
                type="button"
                className="no-print"
                onClick={onClearSlip}
                title="Clear slip"
                style={{
                  background: 'transparent',
                  border: 0,
                  color: 'var(--green-muted)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <RotateCcw size={13} aria-hidden="true" />
                {UI_COPY.clearSlip[lang]}
              </button>
            ) : null}
          </div>

          {slipItems.length === 0 ? (
            <p style={{ fontSize: 14, color: 'var(--green-muted)' }}>{UI_COPY.slipEmpty[lang]}</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {slipItems.map((item) => (
                <div key={item.id} className="slip-item">
                  <div style={{ flex: 1 }}>
                    <div>{item.names[lang]}</div>
                    <div className="slip-qty-ctrl no-print" style={{ marginTop: 4 }}>
                      <button
                        type="button"
                        className="slip-qty-btn"
                        aria-label={`Decrease ${item.names[lang]}`}
                        onClick={() => onUpdateQty(item.id, -1)}
                      >
                        {item.qty === 1 ? <Trash2 size={12} /> : <Minus size={12} />}
                      </button>
                      <span style={{ fontSize: 13, minWidth: 16, textAlign: 'center' }}>
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        className="slip-qty-btn"
                        aria-label={`Increase ${item.names[lang]}`}
                        onClick={() => onUpdateQty(item.id, 1)}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <strong>₹{item.price * item.qty}</strong>
                </div>
              ))}
            </div>
          )}

          <div className="slip-total">
            <span>{UI_COPY.totalLabel[lang]}</span>
            <span>₹{total}</span>
          </div>

          <div className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <a className="pill-btn pill-btn--primary" href="#contact">
              {UI_COPY.bookSlip[lang]}
            </a>
            {slipItems.length > 0 ? (
              <button
                type="button"
                className="pill-btn pill-btn--sm"
                onClick={() => window.print()}
              >
                <Printer size={14} aria-hidden="true" />
                {UI_COPY.printSlip[lang]}
              </button>
            ) : null}
          </div>
        </aside>
      </div>

      <p className="no-print" style={{ fontSize: 14, color: 'var(--green-muted)' }}>
        Sample rates for demonstration. Final billing is confirmed at the reception desk before any
        test or procedure.
      </p>
    </section>
  );
}
