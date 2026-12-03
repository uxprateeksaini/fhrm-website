import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';
import { FormSubmit } from '@/components/FormSubmit';

export const metadata: Metadata = {
  title: 'Contact Fidelity Healthcare Receivables Management',
  description:
    'We welcome inquiries from prospective employees, business partners, and other stakeholders interested in learning more about Fidelity Healthcare…',
};

export default function ContactPage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/office-gurugram-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/office-gurugram.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero hero">
        <div
          className="hero__image"
          style={
            { '--bg': "url('/images/office-gurugram.webp')", '--bg-sm': "url('/images/office-gurugram-sm.webp')" } as React.CSSProperties
          }
          role="presentation"
        />
        <div className="hero__content">
          <span className="eyebrow eyebrow--glass">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            Contact Us
          </span>
          <h1 className="hero__title">
            Connect <span className="t-soft">with FHRM</span>
          </h1>
          <p className="hero__lead">
            We welcome inquiries from prospective employees, business partners, and other stakeholders interested in learning more about
            Fidelity Healthcare Receivables Management Pvt Ltd (FHRM).
          </p>
          <div className="btn-group">
            <a className="btn btn--primary" href="#contact-form">
              Send an inquiry
            </a>
            <a className="btn btn--secondary" href="/careers#openings">
              View job openings
            </a>
          </div>
        </div>
      </section>
      <section className="section section--band" id="contact-form">
        <div className="band band--navy">
          <div className="split split--contact">
            <div className="split__body">
              <span className="brand-bar band__bar" aria-hidden="true" />
              <h2 className="section-title">Get in Touch</h2>
              <p>Please complete the contact form below, and the appropriate member of our team will respond to your inquiry.</p>
            </div>
            <div className="form-card">
              <form className="form" action="#" method="post" data-form="inquiry">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" maxLength={80} name="name" type="text" placeholder="Enter name" required autoComplete="name" />
                  <p className="field__error" id="name-error">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" x2="12" y1="8" y2="12" />
                      <line x1="12" x2="12.01" y1="16" y2="16" />
                    </svg>
                    <span>[Error message]</span>
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" maxLength={100} name="c-email" type="email" placeholder="name@example.com" required autoComplete="email" />
                  <p className="field__error" id="c-email-error">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" x2="12" y1="8" y2="12" />
                      <line x1="12" x2="12.01" y1="16" y2="16" />
                    </svg>
                    <span>[Error message]</span>
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="telephone">
                    Telephone <span className="optional">(optional)</span>
                  </label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    inputMode="tel"
                    maxLength={20}
                    placeholder="Enter telephone number"
                    autoComplete="tel"
                  />
                  <p className="field__error" id="telephone-error">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" x2="12" y1="8" y2="12" />
                      <line x1="12" x2="12.01" y1="16" y2="16" />
                    </svg>
                    <span>[Error message]</span>
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="company">Company or professional affiliation</label>
                  <input
                    id="company" data-kind="text" minLength={2} maxLength={100}
                    name="company"
                    type="text"
                    placeholder="Enter company or affiliation"
                    required
                    autoComplete="organization"
                  />
                  <p className="field__error" id="company-error">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" x2="12" y1="8" y2="12" />
                      <line x1="12" x2="12.01" y1="16" y2="16" />
                    </svg>
                    <span>[Error message]</span>
                  </p>
                </div>
                <div className="field form__full">
                  <label htmlFor="topic">Topic</label>
                  <select id="topic" name="topic" required defaultValue="">
                    <option value="" disabled>
                      What is your inquiry about?
                    </option>
                    <option>Revenue cycle management services</option>
                    <option>Provider credentialing &amp; enrollment</option>
                    <option>Partnership</option>
                    <option>Careers</option>
                    <option>Something else</option>
                  </select>
                  <p className="field__error" id="topic-error">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" x2="12" y1="8" y2="12" />
                      <line x1="12" x2="12.01" y1="16" y2="16" />
                    </svg>
                    <span>[Error message]</span>
                  </p>
                </div>
                <div className="field form__full">
                  <label htmlFor="inquiry">Inquiry</label>
                  <textarea id="inquiry" minLength={10} maxLength={1000} name="inquiry" placeholder="Write the inquiry" required />
                  <p className="field__error" id="inquiry-error">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" x2="12" y1="8" y2="12" />
                      <line x1="12" x2="12.01" y1="16" y2="16" />
                    </svg>
                    <span>[Error message]</span>
                  </p>
                </div>
                <p className="note">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4" />
                    <path d="M12 8h.01" />
                  </svg>
                  <span>
                    Visitors must not submit patient information, medical records, financial account details or other confidential or
                    sensitive information through general inquiry forms.
                  </span>
                </p>
                <div className="form__full">
                  <button className="btn btn--primary-dark" type="submit">
                    Send inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section className="section container inquiries">
        <div className="grid grid--3">
          <div className="inquiry-card">
            <span className="icon-tile icon-tile--52t">
              <svg
                data-icon="mail"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <h2>General Inquiries</h2>
            <p>For general questions about FHRM, our services and how we work.</p>
            <a className="email-row" href="mailto:contact@fhrmpl.com">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>contact@fhrmpl.com</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
          <div className="inquiry-card">
            <span className="icon-tile icon-tile--52t">
              <svg
                data-icon="briefcase"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                <rect width="20" height="14" x="2" y="6" rx="2" />
              </svg>
            </span>
            <h2>Careers & Recruitment</h2>
            <p>For career opportunities, recruitment-related inquiries, and resume submissions, please contact our Human Resources team.</p>
            <ul className="inquiry-card__links">
              <li>
                <a className="link-chevron link-chevron--sm" href="/careers#openings">
                  <span className="link-text">View openings</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </a>
              </li>
              <li>
                <a className="link-chevron link-chevron--sm" href="/careers#apply">
                  <span className="link-text">Submit your resume</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </a>
              </li>
            </ul>
            <a className="email-row" href="mailto:hr@fhrmpl.com">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>hr@fhrmpl.com</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
          <div className="inquiry-card">
            <span className="icon-tile icon-tile--52t">
              <svg
                data-icon="building"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                <path d="M10 6h4" />
                <path d="M10 10h4" />
                <path d="M10 14h4" />
                <path d="M10 18h4" />
              </svg>
            </span>
            <h2>Corporate & Business Inquiries</h2>
            <p>For corporate communications, strategic partnerships, and other business-related inquiries.</p>
            <a className="email-row" href="mailto:corporate@fhrmpl.com">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>corporate@fhrmpl.com</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="band">
          <div className="section-head">
            <h2 className="section-title">Our Office Locations</h2>
          </div>
          <div className="grid grid--2 grid--24">
            <div className="office">
              <div className="office__media">
                <img
                  src="/images/office-gurugram.webp"
                  srcSet="/images/office-gurugram-sm.webp 960w, /images/office-gurugram.webp 1200w"
                  sizes="(max-width: 520px) 300px, 1200px"
                  alt="FHRM Gurugram office"
                  width="580"
                  height="240"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="office__body">
                <h3>Gurugram Office</h3>
                <address>
                  Fidelity Healthcare Receivables Management Pvt Ltd
                  <br />
                  1005, Magnum Tower 1<br />
                  Sector 58, Gurugram
                  <br />
                  Haryana – 122011, India
                </address>
                <a
                  className="link-chevron office__link"
                  href="https://maps.google.com/?q=Magnum+Tower+1+Sector+58+Gurugram"
                  target="_blank"
                  rel="noopener"
                >
                  <span className="link-text">Get directions</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="office">
              <div className="office__media">
                <img
                  src="/images/office-bhubaneswar.webp"
                  alt="FHRM Bhubaneswar office"
                  width="580"
                  height="240"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="office__body">
                <h3>Bhubaneswar Office</h3>
                <address>
                  Fidelity Healthcare Receivables Management Pvt Ltd
                  <br />
                  <span className="placeholder">[Complete Office Address]</span>
                  <br />
                  Bhubaneswar, Odisha
                  <br />
                  India
                </address>
                <a
                  className="link-chevron office__link"
                  href="https://maps.google.com/?q=Bhubaneswar+Odisha"
                  target="_blank"
                  rel="noopener"
                >
                  <span className="link-text">Get directions</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <FormSubmit />
      <SiteBehaviour />
    </>
  );
}
