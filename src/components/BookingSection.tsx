import { type FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONFIG, DEPARTMENTS, type LangIndex, RATE_LIST } from '../data/clinicData';
import type { SlipEntry } from './RateListSection';

interface BookingSectionProps {
  selectedDept: string;
  onDeptChange: (dept: string) => void;
  preferredDoctor: string;
  slip: SlipEntry[];
  total: number;
  lang: LangIndex;
}

export function BookingSection({
  selectedDept,
  onDeptChange,
  preferredDoctor,
  slip,
  total,
  lang,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('Morning (9 AM – 12 PM)');
  const [notes, setNotes] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [previewText, setPreviewText] = useState<string | null>(null);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const slipSummaryLines = slip
    .map((entry) => {
      const item = RATE_LIST.find((r) => r.id === entry.id);
      if (!item) return null;
      return `• ${item.names[lang]} ×${entry.qty} = ₹${item.price * entry.qty}`;
    })
    .filter((x): x is string => x !== null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Appointment Request — ${CLINIC_CONFIG.name}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Department: ${selectedDept}`,
      preferredDoctor ? `Preferred Doctor: ${preferredDoctor}` : null,
      `Date: ${date || 'Earliest available'}`,
      `Time Slot: ${slot}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      slipSummaryLines.length > 0 ? `Visit Slip:\n${slipSummaryLines.join('\n')}` : null,
      total > 0 ? `Estimated Total: ₹${total}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    if (!CLINIC_CONFIG.whatsappNumber) {
      setPreviewText(lines);
      setStatusMessage(
        'Demo preview ready below. Add your clinic WhatsApp number in clinicData.ts to open WhatsApp directly.'
      );
      return;
    }

    setPreviewText(null);
    setStatusMessage('Opening WhatsApp with your appointment request…');
    window.open(
      `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_CONFIG.address);
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyPreview = async () => {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="clinic-section">
      <div>
        <div className="section-eyebrow">Appointments</div>
        <h2>Visit or book an appointment</h2>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'stretch' }}>
        <div style={{ flex: '1 1 360px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="tactile-card" style={{ gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <MapPin size={20} style={{ flexShrink: 0, marginTop: 3, color: 'var(--green-muted)' }} aria-hidden="true" />
              <div>
                <strong>{CLINIC_CONFIG.name}</strong>
                <p style={{ fontSize: 15 }}>{CLINIC_CONFIG.address}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Phone size={18} style={{ flexShrink: 0, color: 'var(--green-muted)' }} aria-hidden="true" />
              <p style={{ fontSize: 15 }}>
                {CLINIC_CONFIG.phone} · {CLINIC_CONFIG.email}
              </p>
            </div>

            <p style={{ fontSize: 14, color: 'var(--green-muted)' }}>{CLINIC_CONFIG.hours}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" className="pill-btn pill-btn--sm" onClick={handleCopyAddress}>
                {copiedAddr ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copiedAddr ? 'Address copied' : 'Copy address'}
              </button>
              <a
                className="pill-btn pill-btn--sm"
                href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC_CONFIG.address)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={14} aria-hidden="true" />
                Open in Maps
              </a>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              minHeight: 220,
              borderRadius: 20,
              border: '1.5px solid var(--green-dark)',
              background: 'var(--bg-sage)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 24,
              textAlign: 'center',
              gap: 8,
            }}
          >
            <MapPin size={28} color="var(--green-dark)" aria-hidden="true" />
            <strong>Shivajinagar · Near FC Road</strong>
            <p style={{ fontSize: 14, color: 'var(--green-muted)', maxWidth: 300 }}>
              Wheelchair-accessible entrance on ground floor. Dedicated 2-wheeler &amp; car parking
              behind Wing B.
            </p>
          </div>
        </div>

        <form className="tactile-card" onSubmit={handleSubmit} style={{ flex: '1 1 380px', gap: 14 }}>
          <label className="field-label">
            Patient name
            <input
              className="field-input"
              name="who"
              required
              placeholder="e.g. Rajeshwari Deshpande"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field-label">
            Phone / WhatsApp number
            <input
              className="field-input"
              name="phone"
              type="tel"
              required
              placeholder="+91 98XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
            <label className="field-label">
              Department
              <select
                className="field-input"
                name="dept"
                value={selectedDept}
                onChange={(e) => onDeptChange(e.target.value)}
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>

            <label className="field-label">
              Preferred date
              <input
                className="field-input"
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
          </div>

          <label className="field-label">
            Preferred slot
            <select className="field-input" value={slot} onChange={(e) => setSlot(e.target.value)}>
              <option>Morning (9 AM – 12 PM)</option>
              <option>Afternoon (12 PM – 4 PM)</option>
              <option>Evening (4 PM – 8 PM)</option>
            </select>
          </label>

          <label className="field-label">
            Notes (optional)
            <input
              className="field-input"
              placeholder="e.g. Need fasting blood test, senior citizen"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>

          {total > 0 ? (
            <div
              style={{
                background: 'var(--bg-sage)',
                borderRadius: 12,
                padding: '10px 14px',
                fontSize: 14,
                border: '1px dashed var(--green-dark)',
              }}
            >
              <strong>Attached Visit Slip:</strong> {slip.reduce((sum, s) => sum + s.qty, 0)} item(s) ·
              Est. <strong>₹{total}</strong>
            </div>
          ) : null}

          <button type="submit" className="pill-btn pill-btn--primary" style={{ marginTop: 4 }}>
            <MessageCircle size={18} aria-hidden="true" />
            Send request on WhatsApp
          </button>

          {statusMessage ? (
            <p role="status" style={{ fontSize: 14, color: 'var(--green-muted)' }}>
              {statusMessage}
            </p>
          ) : null}

          {previewText ? (
            <div
              style={{
                background: 'var(--bg-ivory)',
                border: '1.5px dashed var(--green-dark)',
                borderRadius: 12,
                padding: 14,
                fontFamily: 'monospace',
                fontSize: 13,
                whiteSpace: 'pre-wrap',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div>{previewText}</div>
              <button
                type="button"
                className="pill-btn pill-btn--sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={handleCopyPreview}
              >
                {copiedMsg ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copiedMsg ? 'Copied message' : 'Copy booking message'}
              </button>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
