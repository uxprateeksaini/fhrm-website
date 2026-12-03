import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Healthcare Revenue Cycle Services – FHRM',
  description:
    'Fidelity Healthcare Receivables Management Pvt Ltd (FHRM) provides comprehensive healthcare revenue cycle management, provider credentialing, and…',
};

export default function ServicesPage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-services-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-services.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero hero">
        <div
          className="hero__image"
          style={{ '--bg': "url('/images/hero-services.webp')", '--bg-sm': "url('/images/hero-services-sm.webp')" } as React.CSSProperties}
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
            Our Services
          </span>
          <h1 className="hero__title">
            Specialized Expertise <span className="t-soft">Across the Healthcare Revenue Cycle</span>
          </h1>
          <p className="hero__lead">
            Fidelity Healthcare Receivables Management Pvt Ltd (FHRM) provides comprehensive healthcare revenue cycle management, provider
            credentialing, and administrative support services for the US healthcare industry.
          </p>
          <p className="hero__text">
            Our specialized teams combine healthcare domain expertise, structured operational processes, intelligent technology, and quality
            management to support the administrative and financial functions of healthcare organizations.
          </p>
        </div>
      </section>
      <section className="section section--band">
        <div className="band">
          <div className="section-head">
            <h2 className="section-title">Our Service Capabilities</h2>
          </div>
          <div className="svc-cards">
            <article className="svc-card">
              <div
                className="svc-card__image"
                style={
                  { '--bg': "url('/images/svc-front-end.webp')", '--bg-sm': "url('/images/svc-front-end-sm.webp')" } as React.CSSProperties
                }
                role="presentation"
              />
              <div className="svc-card__content">
                <span className="svc-card__num">01 / 04</span>
                <h3>Front-End Revenue Cycle Services</h3>
                <p>
                  Establishing the foundation for an efficient revenue cycle through patient scheduling, registration, insurance eligibility
                  verification, benefits verification, prior authorization, and referral management.
                </p>
                <ul className="svc-card__tags">
                  <li>Scheduling</li>
                  <li>Registration</li>
                  <li>Eligibility</li>
                  <li>Benefits</li>
                  <li>Prior authorization</li>
                  <li>Referrals</li>
                </ul>
                <a className="link-arrow" href="/front-end-revenue-cycle-services">
                  <span className="link-text">Explore service</span>
                  <span className="sr-only">: Front-End Revenue Cycle Services</span>
                  <span className="link-arrow__chip">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>
            </article>
            <article className="svc-card">
              <div
                className="svc-card__image"
                style={
                  {
                    '--bg': "url('/images/svc-mid-revenue.webp')",
                    '--bg-sm': "url('/images/svc-mid-revenue-sm.webp')",
                  } as React.CSSProperties
                }
                role="presentation"
              />
              <div className="svc-card__content">
                <span className="svc-card__num">02 / 04</span>
                <h3>Mid-Revenue Cycle Services</h3>
                <p>
                  Connecting healthcare service delivery with accurate reimbursement through medical coding, coding audits, charge capture,
                  claims validation, electronic data exchange, and claims submission.
                </p>
                <ul className="svc-card__tags">
                  <li>Medical coding</li>
                  <li>Coding audits</li>
                  <li>Charge capture</li>
                  <li>Claims validation</li>
                  <li>EDI</li>
                  <li>Claims submission</li>
                </ul>
                <a className="link-arrow" href="/mid-revenue-cycle-services">
                  <span className="link-text">Explore service</span>
                  <span className="sr-only">: Mid-Revenue Cycle Services</span>
                  <span className="link-arrow__chip">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>
            </article>
            <article className="svc-card">
              <div
                className="svc-card__image"
                style={
                  { '--bg': "url('/images/svc-back-end.webp')", '--bg-sm': "url('/images/svc-back-end-sm.webp')" } as React.CSSProperties
                }
                role="presentation"
              />
              <div className="svc-card__content">
                <span className="svc-card__num">03 / 04</span>
                <h3>Back-End Revenue Cycle Services</h3>
                <p>
                  Supporting effective reimbursement and financial performance through payment posting, accounts receivable management,
                  denial resolution, appeals, payment reconciliation, and workers&apos; compensation billing.
                </p>
                <ul className="svc-card__tags">
                  <li>Payment posting</li>
                  <li>Accounts receivable</li>
                  <li>Denial resolution</li>
                  <li>Appeals</li>
                  <li>Reconciliation</li>
                  <li>Workers&apos; compensation</li>
                </ul>
                <a className="link-arrow" href="/back-end-revenue-cycle-services">
                  <span className="link-text">Explore service</span>
                  <span className="sr-only">: Back-End Revenue Cycle Services</span>
                  <span className="link-arrow__chip">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>
            </article>
            <article className="svc-card">
              <div
                className="svc-card__image"
                style={
                  {
                    '--bg': "url('/images/svc-credentialing.webp')",
                    '--bg-sm': "url('/images/svc-credentialing-sm.webp')",
                  } as React.CSSProperties
                }
                role="presentation"
              />
              <div className="svc-card__content">
                <span className="svc-card__num">04 / 04</span>
                <h3>Provider Credentialing & Enrollment</h3>
                <p>
                  Supporting provider participation in healthcare networks through credentialing, primary source verification, commercial
                  and government payer enrollment, recredentialing, and ongoing provider information management.
                </p>
                <ul className="svc-card__tags">
                  <li>Credentialing</li>
                  <li>Primary source verification</li>
                  <li>Payer enrollment</li>
                  <li>Recredentialing</li>
                </ul>
                <a className="link-arrow" href="/provider-credentialing-enrollment">
                  <span className="link-text">Explore service</span>
                  <span className="sr-only">: Provider Credentialing & Enrollment</span>
                  <span className="link-arrow__chip">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section container" id="how-we-work">
        <div className="section-head">
          <h2 className="section-title">How We Work With You</h2>
          <p>A clear, phased path from the first conversation to steady, measured operations.</p>
        </div>
        <ol className="steps" data-live="">
          <li className="steps__item">
            <span className="steps__num">01</span>
            <h3>Discovery</h3>
            <p>We review your workflows, systems, payer mix and volumes to see exactly where support is needed.</p>
          </li>
          <li className="steps__item">
            <span className="steps__num">02</span>
            <h3>Transition</h3>
            <p>A dedicated team is trained on your processes, system access is set up and every workflow is documented.</p>
          </li>
          <li className="steps__item">
            <span className="steps__num">03</span>
            <h3>Go-live</h3>
            <p>Work starts in agreed phases, with close supervision and quality checks through the first weeks.</p>
          </li>
          <li className="steps__item">
            <span className="steps__num">04</span>
            <h3>Ongoing reporting</h3>
            <p>Regular performance reports and quality reviews against agreed metrics, with continuous improvement.</p>
          </li>
        </ol>
      </section>
      <section className="section container orgs-split">
        <div className="orgs-split__head">
          <h2 className="section-title">Healthcare Organizations We Support</h2>
          <p>Our capabilities extend across a diverse range of healthcare organizations, including:</p>
        </div>
        <ul className="grid grid--2">
          <li className="org-card org-card--lg">
            <svg
              data-icon="user"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Independent physician practices
          </li>
          <li className="org-card org-card--lg">
            <svg
              data-icon="users"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Multi-specialty medical groups
          </li>
          <li className="org-card org-card--lg">
            <svg
              data-icon="hospital"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 6v4" />
              <path d="M14 14h-4" />
              <path d="M14 18h-4" />
              <path d="M14 8h-4" />
              <path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
              <path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18" />
            </svg>
            Hospitals and health systems
          </li>
          <li className="org-card org-card--lg">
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
            Healthcare management organizations
          </li>
          <li className="org-card org-card--lg">
            <svg
              data-icon="pulse"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                data-draw=""
                d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
              />
            </svg>
            Specialty healthcare practices
          </li>
          <li className="org-card org-card--lg">
            <svg
              data-icon="layers"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
              <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
              <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
            </svg>
            Healthcare service organizations
          </li>
        </ul>
      </section>
      <section className="section section--band">
        <div
          className="closing"
          style={{ '--bg': "url('/images/hero-about.webp')", '--bg-sm': "url('/images/closing-about-sm.webp')" } as React.CSSProperties}
        >
          <div className="closing__text closing__text--wide">
            <span className="brand-bar" aria-hidden="true" />
            <h2>An Integrated Operational Approach</h2>
            <p className="closing__lead">
              Our service delivery framework is built around specialized healthcare expertise, experienced professionals, standardized
              workflows, technology-enabled operations, quality assurance, and responsible information management.
            </p>
            <p>
              By combining these capabilities, we support accurate, efficient, and scalable healthcare operations across the revenue cycle.
            </p>
            <div className="closing__divider" />
            <p className="closing__tagline">Specialized Expertise. Integrated Capabilities. Operational Excellence.</p>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a className="btn btn--outline-dark btn--wrap" href="/people-culture">
              Our people & culture
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
