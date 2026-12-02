import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Provider Credentialing & Enrollment – FHRM',
  description:
    "Provider credentialing and enrollment are essential to establishing and maintaining healthcare providers' participation in insurance networks and…",
};

export default function ProviderCredentialingEnrollmentPage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/svc-credentialing-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/svc-credentialing.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero strip-hero">
        <div
          className="strip-hero__bg"
          style={
            {
              '--bg': "url('/images/svc-credentialing.webp')",
              '--bg-sm': "url('/images/svc-credentialing-sm.webp')",
            } as React.CSSProperties
          }
          role="presentation"
        />
        <div className="strip-hero__inner">
          <div className="strip-hero__text">
            <nav className="eyebrow eyebrow--glass breadcrumb" aria-label="Breadcrumb">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <ol>
                <li>
                  <a href="/services">
                    <span className="link-text">Our Services</span>
                  </a>
                </li>
                <li aria-current="page">Provider Credentialing & Enrollment</li>
              </ol>
            </nav>
            <h1 className="strip-hero__title">
              Supporting Provider Participation <span className="t-soft">in the Healthcare Ecosystem</span>
            </h1>
            <p className="strip-hero__lead">
              Provider credentialing and enrollment are essential to establishing and maintaining healthcare providers&apos; participation
              in insurance networks and reimbursement programs.
            </p>
            <p>
              FHRM&apos;s specialized teams combine extensive knowledge of the US payer environment, credentialing requirements,
              documentation standards, and structured application management processes.
            </p>
          </div>
          <nav className="cycle-card" aria-label="The healthcare revenue cycle">
            <h2>The healthcare revenue cycle</h2>
            <ul>
              <li>
                <a href="/front-end-revenue-cycle-services">
                  <span>01</span>Front-End Revenue Cycle Services
                </a>
              </li>
              <li>
                <a href="/mid-revenue-cycle-services">
                  <span>02</span>Mid-Revenue Cycle Services
                </a>
              </li>
              <li>
                <a href="/back-end-revenue-cycle-services">
                  <span>03</span>Back-End Revenue Cycle Services
                </a>
              </li>
              <li>
                <a href="/provider-credentialing-enrollment" aria-current="page">
                  <span>04</span>Provider Credentialing & Enrollment
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </section>
      <nav className="svc-nav" aria-label="Revenue cycle services">
        <div className="svc-nav__inner">
          <a className="svc-nav__all" href="/services">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>All services</span>
          </a>
          <ul className="svc-nav__list">
            <li>
              <a href="/front-end-revenue-cycle-services">
                <span className="svc-nav__num">01</span>
                <span className="svc-nav__short">Front-End</span>
                <span className="svc-nav__long">Front-End Revenue Cycle</span>
              </a>
            </li>
            <li>
              <a href="/mid-revenue-cycle-services">
                <span className="svc-nav__num">02</span>
                <span className="svc-nav__short">Mid-Revenue</span>
                <span className="svc-nav__long">Mid-Revenue Cycle</span>
              </a>
            </li>
            <li>
              <a href="/back-end-revenue-cycle-services">
                <span className="svc-nav__num">03</span>
                <span className="svc-nav__short">Back-End</span>
                <span className="svc-nav__long">Back-End Revenue Cycle</span>
              </a>
            </li>
            <li>
              <a href="/provider-credentialing-enrollment" aria-current="page">
                <span className="svc-nav__num">04</span>
                <span className="svc-nav__short">Credentialing</span>
                <span className="svc-nav__long">Credentialing & Enrollment</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <section className="section section--band">
        <div className="band">
          <div className="section-head">
            <h2 className="section-title">Our Capabilities</h2>
          </div>
          <div className="grid grid--2 caps">
            <div className="cap-card">
              <span className="cap-card__num">01</span>
              <div>
                <h3>Provider Credentialing</h3>
                <p>
                  Collection, review, organization, and submission of professional credentials, licenses, certifications, and supporting
                  provider documentation.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">02</span>
              <div>
                <h3>Primary Source Verification</h3>
                <p>
                  Verification of applicable provider qualifications, professional licenses, education, training, certifications, and other
                  credentials through appropriate primary sources.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">03</span>
              <div>
                <h3>Commercial Insurance Enrollment</h3>
                <p>
                  Preparation, submission, and management of provider and practice enrollment applications with commercial insurance payers
                  and healthcare networks.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">04</span>
              <div>
                <h3>Medicare & Medicaid Enrollment</h3>
                <p>Application preparation, documentation, submission, and follow-up for applicable government healthcare programs.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">05</span>
              <div>
                <h3>PECOS Management</h3>
                <p>
                  Support for Medicare enrollment, updates, and revalidation through the Provider Enrollment, Chain, and Ownership System
                  (PECOS).
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">06</span>
              <div>
                <h3>NPI Registration & Maintenance</h3>
                <p>
                  Assistance with National Provider Identifier (NPI) applications, updates, and maintenance of individual and organizational
                  provider information.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">07</span>
              <div>
                <h3>CAQH Profile Management</h3>
                <p>Creation, updating, maintenance, and authorized attestation support for provider profiles and related documentation.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">08</span>
              <div>
                <h3>Group & Individual Provider Enrollment</h3>
                <p>Enrollment support for individual healthcare professionals, group practices, and healthcare organizations.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">09</span>
              <div>
                <h3>Provider Recredentialing & Revalidation</h3>
                <p>
                  Monitoring renewal requirements, preparing updated documentation, and coordinating recredentialing and revalidation
                  activities.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">10</span>
              <div>
                <h3>Provider Demographic Updates</h3>
                <p>
                  Management of changes to practice locations, contact information, tax identification details, group affiliations, and
                  other provider records.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">11</span>
              <div>
                <h3>Payer Roster Management</h3>
                <p>Preparation, review, updating, and submission of provider rosters in accordance with applicable payer requirements.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">12</span>
              <div>
                <h3>Application Tracking & Follow-Up</h3>
                <p>
                  Monitoring application progress, communicating with payers, identifying outstanding requirements, and maintaining
                  application status records.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">13</span>
              <div>
                <h3>Ongoing Credentialing Maintenance</h3>
                <p>
                  Monitoring documentation validity, license and certification expiration dates, renewal requirements, and ongoing provider
                  information updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="approach approach--light">
          <div className="approach__head">
            <span className="brand-bar band__bar" aria-hidden="true" />
            <h2 className="section-title">Our Operational Approach</h2>
            <p>
              Our approach combines specialized knowledge, technology-enabled workflows, and organized processes to support efficient and
              consistent credentialing and enrollment operations.
            </p>
          </div>
          <ul className="ticks">
            <li>
              <span className="check-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>Accurate and complete provider documentation.</span>
            </li>
            <li>
              <span className="check-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>Knowledge of payer-specific enrollment requirements.</span>
            </li>
            <li>
              <span className="check-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>Structured application management and tracking.</span>
            </li>
            <li>
              <span className="check-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>Timely follow-up and renewal monitoring.</span>
            </li>
            <li>
              <span className="check-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>Confidentiality, quality assurance, and process consistency.</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section section--band">
        <div
          className="closing"
          style={
            {
              '--bg': "url('/images/svc-credentialing.webp')",
              '--bg-sm': "url('/images/svc-credentialing-sm.webp')",
            } as React.CSSProperties
          }
        >
          <div className="closing__text">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Specialized Knowledge. Structured Execution. Ongoing Compliance Support.</h2>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a className="btn btn--outline-dark btn--wrap" href="/services">
              View all services
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
