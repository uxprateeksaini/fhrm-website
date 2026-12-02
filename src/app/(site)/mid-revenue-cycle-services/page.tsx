import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Mid-Revenue Cycle Services – FHRM',
  description:
    'Mid-revenue cycle operations form the critical link between healthcare service delivery and reimbursement. These activities require specialized knowledge…',
};

export default function MidRevenueCycleServicesPage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/svc-mid-revenue-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/svc-mid-revenue.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero strip-hero">
        <div
          className="strip-hero__bg"
          style={
            { '--bg': "url('/images/svc-mid-revenue.webp')", '--bg-sm': "url('/images/svc-mid-revenue-sm.webp')" } as React.CSSProperties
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
                <li aria-current="page">Mid-Revenue Cycle Services</li>
              </ol>
            </nav>
            <h1 className="strip-hero__title">
              Connecting Healthcare Services <span className="t-soft">with Accurate Reimbursement</span>
            </h1>
            <p className="strip-hero__lead">
              Mid-revenue cycle operations form the critical link between healthcare service delivery and reimbursement. These activities
              require specialized knowledge of medical terminology, clinical documentation, coding standards, payer guidelines, and
              electronic billing processes.
            </p>
            <p>FHRM supports the accurate transformation of healthcare service information into structured billing and claims data.</p>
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
                <a href="/mid-revenue-cycle-services" aria-current="page">
                  <span>02</span>Mid-Revenue Cycle Services
                </a>
              </li>
              <li>
                <a href="/back-end-revenue-cycle-services">
                  <span>03</span>Back-End Revenue Cycle Services
                </a>
              </li>
              <li>
                <a href="/provider-credentialing-enrollment">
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
              <a href="/mid-revenue-cycle-services" aria-current="page">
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
              <a href="/provider-credentialing-enrollment">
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
                <h3>Medical Coding</h3>
                <p>
                  Assignment and review of diagnosis and procedure codes in accordance with applicable ICD-10-CM, CPT, HCPCS, and
                  payer-specific coding guidelines.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">02</span>
              <div>
                <h3>Medical Coding Audits</h3>
                <p>
                  Review of coding accuracy, documentation support, coding consistency, and adherence to applicable coding requirements.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">03</span>
              <div>
                <h3>Modifier Review & Validation</h3>
                <p>Review of procedure modifiers for appropriateness, documentation support, and applicable payer guidelines.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">04</span>
              <div>
                <h3>Charge Entry & Charge Capture</h3>
                <p>
                  Processing healthcare service charges, reviewing charge information, and identifying missing or inconsistent billing
                  elements.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">05</span>
              <div>
                <h3>Coding & Billing Review</h3>
                <p>
                  Review of coding and billing information to identify potential discrepancies, documentation gaps, and errors before claims
                  submission.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">06</span>
              <div>
                <h3>Claims Preparation</h3>
                <p>Preparation and review of patient, provider, insurance, procedure, diagnosis, and other required billing information.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">07</span>
              <div>
                <h3>Claims Scrubbing & Validation</h3>
                <p>Validation of claims against applicable billing requirements, coding rules, payer-specific edits, and system checks.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">08</span>
              <div>
                <h3>Claims Submission</h3>
                <p>
                  Electronic submission of claims through practice management systems, healthcare clearinghouses, and applicable payer
                  channels.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">09</span>
              <div>
                <h3>Electronic Data Interchange (EDI) Management</h3>
                <p>
                  Management and monitoring of relevant healthcare electronic transactions, claim acknowledgments, transaction errors, and
                  electronic data exchange workflows.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">10</span>
              <div>
                <h3>Claims Rejection Management</h3>
                <p>Identification, review, correction, and resubmission of rejected claims to support timely claims processing.</p>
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
              Our approach combines healthcare domain expertise, intelligent technology, and quality management to strengthen billing
              accuracy and support efficient reimbursement.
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
              <span>Coding and billing accuracy.</span>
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
              <span>Specialty-specific knowledge.</span>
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
              <span>Adherence to applicable coding and payer guidelines.</span>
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
              <span>Technology-enabled claims validation.</span>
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
              <span>Structured quality reviews and continuous training.</span>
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
              <span>Timely claims preparation and submission.</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section section--band">
        <div
          className="closing"
          style={
            { '--bg': "url('/images/svc-mid-revenue.webp')", '--bg-sm': "url('/images/svc-mid-revenue-sm.webp')" } as React.CSSProperties
          }
        >
          <div className="closing__text">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Precision in Coding. Accuracy in Billing.</h2>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a
              className="btn btn--outline-dark btn--wrap"
              href="/back-end-revenue-cycle-services"
              aria-label="Next service: Back-End Revenue Cycle Services"
            >
              Next: Back-End
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
