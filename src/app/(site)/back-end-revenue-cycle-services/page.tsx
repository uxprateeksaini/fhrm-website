import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Back-End Revenue Cycle Services – FHRM',
  description:
    'Back-end revenue cycle operations are essential to managing reimbursement, resolving outstanding claims, and maintaining financial visibility.',
};

export default function BackEndRevenueCycleServicesPage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/svc-back-end-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/svc-back-end.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero strip-hero">
        <div
          className="strip-hero__bg"
          style={{ '--bg': "url('/images/svc-back-end.webp')", '--bg-sm': "url('/images/svc-back-end-sm.webp')" } as React.CSSProperties}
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
                <li aria-current="page">Back-End Revenue Cycle Services</li>
              </ol>
            </nav>
            <h1 className="strip-hero__title">
              Supporting Effective Reimbursement <span className="t-soft">and Financial Performance</span>
            </h1>
            <p className="strip-hero__lead">
              Back-end revenue cycle operations are essential to managing reimbursement, resolving outstanding claims, and maintaining
              financial visibility.
            </p>
            <p>
              FHRM combines specialized payer knowledge, analytical capabilities, technology-enabled workflows, and experienced
              professionals to support effective receivables management and revenue cycle performance.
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
                <a href="/back-end-revenue-cycle-services" aria-current="page">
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
              <a href="/mid-revenue-cycle-services">
                <span className="svc-nav__num">02</span>
                <span className="svc-nav__short">Mid-Revenue</span>
                <span className="svc-nav__long">Mid-Revenue Cycle</span>
              </a>
            </li>
            <li>
              <a href="/back-end-revenue-cycle-services" aria-current="page">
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
                <h3>Payment Posting & Electronic Remittance Processing</h3>
                <p>
                  Processing insurance and patient payments, electronic remittance advice (ERA), adjustments, and related financial
                  transactions.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">02</span>
              <div>
                <h3>Payment Reconciliation</h3>
                <p>
                  Reconciliation of posted payments, remittance information, adjustments, and related financial records to identify and
                  resolve discrepancies.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">03</span>
              <div>
                <h3>Accounts Receivable Management</h3>
                <p>Monitoring outstanding balances, reviewing claim status, prioritizing accounts, and addressing reimbursement delays.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">04</span>
              <div>
                <h3>Accounts Receivable Aging Analysis</h3>
                <p>
                  Analysis of outstanding receivables by aging category, payer, and other relevant parameters to support effective follow-up
                  and account prioritization.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">05</span>
              <div>
                <h3>Insurance Follow-Up</h3>
                <p>
                  Communication with insurance payers to determine claim status, resolve outstanding requirements, and address reimbursement
                  delays.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">06</span>
              <div>
                <h3>Denial Management & Prevention</h3>
                <p>
                  Identification, analysis, and resolution of denied claims, supported by root cause analysis and preventive measures to
                  reduce recurring denials.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">07</span>
              <div>
                <h3>Appeals & Reconsideration Management</h3>
                <p>Preparation, submission, documentation, tracking, and follow-up of appeals and reconsideration requests.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">08</span>
              <div>
                <h3>Underpayment Identification & Recovery Support</h3>
                <p>
                  Review of reimbursement information to identify potential underpayments and support appropriate corrective action and
                  follow-up.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">09</span>
              <div>
                <h3>Workers&apos; Compensation Billing</h3>
                <p>
                  Specialized billing, claims follow-up, payment review, denial resolution, and reimbursement support for workers&apos;
                  compensation claims, in accordance with applicable requirements.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">10</span>
              <div>
                <h3>Patient Billing Support</h3>
                <p>Patient statement processing, balance review, account reconciliation, and related administrative activities.</p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">11</span>
              <div>
                <h3>Credit Balance & Refund Management</h3>
                <p>
                  Review of credit balances, identification of potential overpayments, and documentation and coordination of refund
                  requirements.
                </p>
              </div>
            </div>
            <div className="cap-card">
              <span className="cap-card__num">12</span>
              <div>
                <h3>Revenue Cycle Reporting & Analytics</h3>
                <p>
                  Operational reporting and analysis covering receivables, aging, denials, reimbursement, productivity, and other revenue
                  cycle performance indicators.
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
              Our approach emphasizes financial visibility, accountability, and efficient management of outstanding receivables throughout
              the back-end revenue cycle.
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
              <span>Systematic account prioritization and timely follow-up.</span>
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
              <span>Payer-specific knowledge and reimbursement analysis.</span>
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
              <span>Root cause analysis and denial prevention.</span>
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
              <span>Accurate financial reconciliation and documentation.</span>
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
              <span>Technology-enabled workflows and performance monitoring.</span>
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
              <span>Structured quality assurance and continuous improvement.</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section section--band">
        <div
          className="closing"
          style={{ '--bg': "url('/images/svc-back-end.webp')", '--bg-sm': "url('/images/svc-back-end-sm.webp')" } as React.CSSProperties}
        >
          <div className="closing__text">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Financial Visibility. Structured Execution. Continuous Improvement.</h2>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a
              className="btn btn--outline-dark btn--wrap"
              href="/provider-credentialing-enrollment"
              aria-label="Next service: Provider Credentialing & Enrollment"
            >
              Next: Credentialing
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
