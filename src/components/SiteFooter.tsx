import type { SiteSettings } from '@/lib/settings';

const Placeholder = ({ children }: { children: string }) => <span className="placeholder">{children}</span>;

export function SiteFooter({ settings, year }: { settings: SiteSettings; year: number }) {
  const office = settings.offices[0];
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="site-footer__logo" href="/" aria-label="FHRM home">
              <img
                src="/images/logo.svg"
                alt="Fidelity Healthcare Receivables Management"
                width="170"
                height="44"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p>
              Fidelity Healthcare Receivables Management Pvt Ltd is a specialized healthcare outsourcing organization supporting revenue
              cycle management and provider credentialing operations for the US healthcare industry.
            </p>
            <a className="site-footer__social" href={settings.linkedin || '#'} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
              </svg>
              LinkedIn
            </a>
          </div>
          <nav className="site-footer__col" aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li>
                <a href="/about">About Us</a>
              </li>
              <li>
                <a href="/leadership">Leadership</a>
              </li>
              <li>
                <a href="/technology-quality-compliance">Technology, Quality & Compliance</a>
              </li>
              <li>
                <a href="/people-culture">Our People & Culture</a>
              </li>
              <li>
                <a href="/careers">Careers</a>
              </li>
              <li>
                <a href="/contact">Contact Us</a>
              </li>
            </ul>
          </nav>
          <nav className="site-footer__col" aria-label="Services">
            <h2>Services</h2>
            <ul>
              <li>
                <a href="/services">Services Overview</a>
              </li>
              <li>
                <a href="/front-end-revenue-cycle-services">Front-End Revenue Cycle Services</a>
              </li>
              <li>
                <a href="/mid-revenue-cycle-services">Mid-Revenue Cycle Services</a>
              </li>
              <li>
                <a href="/back-end-revenue-cycle-services">Back-End Revenue Cycle Services</a>
              </li>
              <li>
                <a href="/provider-credentialing-enrollment">Provider Credentialing & Enrollment</a>
              </li>
            </ul>
          </nav>
          <div className="site-footer__col site-footer__contact">
            <h2>Contact</h2>
            <ul>
              <li>
                <address>
                  {office?.lines.map((line, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li>
                <a className="site-footer__email" href={`mailto:${settings.email}`}>
                  {settings.email}
                </a>
              </li>
              <li>
                {settings.phone ? (
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>
                ) : (
                  <Placeholder>[Telephone]</Placeholder>
                )}
              </li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>
            © {year} Fidelity Healthcare Receivables Management Pvt Ltd. All rights reserved. CIN:{' '}
            {settings.cin || <Placeholder>[CIN]</Placeholder>}
          </p>
          <ul>
            <li>
              <a href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms-of-use">Terms of Use</a>
            </li>
            <li>
              <a href="/privacy-policy#cookies-and-website-analytics" data-cookie-open="">
                Cookie Preferences
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
