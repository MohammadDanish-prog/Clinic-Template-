import { CLINIC_CONFIG } from '../data/clinicData';

interface HeaderProps {
  slipCount: number;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#services', label: 'Services' },
  { href: '#rates', label: 'Rate List' },
  { href: '#info', label: 'Patient Info' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ slipCount }: HeaderProps) {
  return (
    <header className="site-header">
      <a href="#home" className="site-brand">
        <span aria-hidden="true">{CLINIC_CONFIG.shortTag}</span>
        <span>{CLINIC_CONFIG.name}</span>
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
            {link.href === '#rates' && slipCount > 0 ? (
              <span
                className="badge badge--lime"
                style={{ marginLeft: 6, padding: '2px 7px', fontSize: 11 }}
              >
                {slipCount}
              </span>
            ) : null}
          </a>
        ))}
      </nav>

      <a className="pill-btn pill-btn--primary" href="#contact">
        Book Appointment
      </a>
    </header>
  );
}
