import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Front-End Revenue Cycle Services – FHRM',
  description:
    'Effective front-end revenue cycle management begins with accurate patient information, insurance verification, and timely completion of administrative…',
};

export default function FrontEndRevenueCycleServicesPage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/svc-front-end-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/svc-front-end.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero strip-hero">
        <div
          className="strip-hero__bg"
          style={{ '--bg': "url('/images/svc-front-end.webp')", '--bg-sm': "url('/images/svc-front-end-sm.webp')" } as React.CSSProperties}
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
                <li aria-current="page">Front-End Revenue Cycle Services</li>
              </ol>
            </nav>
            <h1 className="strip-hero__title">
              Establishing the Foundation <span className="t-soft">for an Efficient Revenue Cycle</span>
            </h1>
            <p className="strip-hero__lead">
              Effective front-end revenue cycle management begins with accurate patient information, insurance verification, and timely
              completion of administrative requirements.
            </p>
            <p>
              FHRM supports these critical activities through specialized healthcare expertise, structured workflows, payer-specific
              knowledge, and quality-focused operational processes.
            </p>
          </div>
          <nav className="cycle-card" aria-label="The healthcare revenue cycle">
            <h2>The healthcare revenue cycle</h2>
            <ul>
              <li>
                <a href="/front-end-revenue-cycle-services" aria-current="page">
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
              <a href="/front-end-revenue-cycle-services" aria-current="page">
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
                <h3>Patient Scheduling & Appointment Management</h3>
                <p>Appointment scheduling, rescheduling, appointment coordination, and maintenance of scheduling information.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">02</span>
              <div>
                <h3>Patient Pre‑Registration & Registration</h3>
                <p>Collection, entry, verification, and maintenance of patient demographic, insurance, and administrative information.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">03</span>
              <div>
                <h3>Insurance Eligibility Verification</h3>
                <p>Verification of active insurance coverage, policy status, effective dates, and applicable payer requirements.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">04</span>
              <div>
                <h3>Benefits Verification</h3>
                <p>
                  Review of coverage details, copayments, deductibles, coinsurance, coverage limitations, and patient financial
                  responsibilities.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">05</span>
              <div>
                <h3>Prior Authorization Management</h3>
                <p>
                  Documentation review, authorization request preparation and submission, payer communication, status tracking, and
                  follow-up.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">06</span>
              <div>
                <h3>Authorization Renewals</h3>
                <p>
                  Monitoring authorization validity, tracking expiration dates, and coordinating renewal requirements to support continuity
                  of care.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">07</span>
              <div>
                <h3>Referral Management</h3>
                <p>Verification, coordination, documentation, and tracking of referral requirements.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">08</span>
              <div>
                <h3>Patient Information Validation</h3>
                <p>
                  Review of patient demographic and insurance information for accuracy, completeness, and consistency before downstream
                  billing activities.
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
              By addressing administrative requirements early in the revenue cycle, our teams help reduce avoidable billing errors, prevent
              authorization-related issues, and support efficient claims processing.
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
              <span>Accurate and complete patient information.</span>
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
              <span>Understanding of payer-specific requirements.</span>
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
              <span>Timely verification and authorization management.</span>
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
              <span>Structured documentation and quality monitoring.</span>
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
              <span>Coordination with downstream revenue cycle functions.</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section section--band">
        <div
          className="closing"
          style={{ '--bg': "url('/images/svc-front-end.webp')", '--bg-sm': "url('/images/svc-front-end-sm.webp')" } as React.CSSProperties}
        >
          <div className="closing__text">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Accuracy from the Beginning. Efficiency Throughout.</h2>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a
              className="btn btn--outline-dark btn--wrap"
              href="/mid-revenue-cycle-services"
              aria-label="Next service: Mid-Revenue Cycle Services"
            >
              Next: Mid-Revenue
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
