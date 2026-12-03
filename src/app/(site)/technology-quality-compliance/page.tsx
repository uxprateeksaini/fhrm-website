import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Technology, Quality & Compliance – FHRM',
  description:
    'At Fidelity Healthcare Receivables Management Pvt Ltd (FHRM), technology, quality, and compliance are fundamental to our operational philosophy.',
};

export default function TechnologyQualityCompliancePage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-technology-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-technology.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero hero">
        <div
          className="hero__image"
          style={
            { '--bg': "url('/images/hero-technology.webp')", '--bg-sm': "url('/images/hero-technology-sm.webp')" } as React.CSSProperties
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
            Technology, Quality & Compliance
          </span>
          <h1 className="hero__title">
            Powered by Technology. <span className="t-soft">Driven by Quality. Committed to Integrity.</span>
          </h1>
          <p className="hero__lead">
            At Fidelity Healthcare Receivables Management Pvt Ltd (FHRM), technology, quality, and compliance are fundamental to our
            operational philosophy.
          </p>
          <p className="hero__text">
            We combine specialized healthcare expertise, intelligent technology, structured processes, and responsible information
            management to support efficient, accurate, and scalable healthcare operations.
          </p>
        </div>
      </section>
      <section className="section container split split--wide">
        <div className="split__body">
          <h2 className="section-title">Technology & Innovation</h2>
          <p>
            We continuously invest in technology and evaluate emerging solutions to enhance operational efficiency, improve accuracy, and
            strengthen our service delivery capabilities.
          </p>
          <p>
            Our approach combines human expertise with technological innovation to support sustainable growth and operational excellence.
          </p>
        </div>
        <div className="focus">
          <p className="focus__label">Our technology focus encompasses:</p>
          <ul>
            <li>
              <span className="focus__icon">
                <svg
                  data-icon="sparkle"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                </svg>
              </span>
              <span>Artificial intelligence and intelligent automation.</span>
            </li>
            <li>
              <span className="focus__icon">
                <svg
                  data-icon="code"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m18 16 4-4-4-4" />
                  <path d="m6 8-4 4 4 4" />
                  <path d="m14.5 4-5 16" />
                </svg>
              </span>
              <span>In-house software development.</span>
            </li>
            <li>
              <span className="focus__icon">
                <svg
                  data-icon="exchange"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 3 4 7l4 4" />
                  <path d="M4 7h16" />
                  <path d="m16 21 4-4-4-4" />
                  <path d="M20 17H4" />
                </svg>
              </span>
              <span>Healthcare systems and electronic data exchange.</span>
            </li>
            <li>
              <span className="focus__icon">
                <svg
                  data-icon="flow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="8" height="8" x="3" y="3" rx="2" />
                  <path data-draw="" d="M7 11v4a2 2 0 0 0 2 2h4" />
                  <rect width="8" height="8" x="13" y="13" rx="2" />
                </svg>
              </span>
              <span>Workflow optimization and process automation.</span>
            </li>
            <li>
              <span className="focus__icon">
                <svg
                  data-icon="chart"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                  <path d="M18 17V9" />
                  <path d="M13 17V5" />
                  <path d="M8 17v-3" />
                </svg>
              </span>
              <span>Data analytics and performance monitoring.</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="band band--navy ai-band">
          <div className="ai-band__head">
            <div>
              <span className="brand-bar band__bar" aria-hidden="true" />
              <h2 className="section-title">Artificial Intelligence & In‑House Technology</h2>
            </div>
            <div className="split__body">
              <p className="lead-xl">
                FHRM recognizes the transformative potential of artificial intelligence and automation in healthcare revenue cycle
                management.
              </p>
            </div>
          </div>
          <div className="tech-tabs">
            <div className="tech-tabs__list" role="tablist" aria-label="Our technology">
              <button className="tech-tabs__tab" type="button" role="tab" id="tab-ai" aria-controls="panel-ai" aria-selected="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                  <path d="M19 3v4" />
                  <path d="M17 5h4" />
                </svg>
                <span>AI & automation</span>
              </button>
              <button
                className="tech-tabs__tab"
                type="button"
                role="tab"
                id="tab-software"
                aria-controls="panel-software"
                aria-selected="false"
                tabIndex={-1}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m16 18 6-6-6-6" />
                  <path d="m8 6-6 6 6 6" />
                </svg>
                <span>In-house software</span>
              </button>
              <button
                className="tech-tabs__tab"
                type="button"
                role="tab"
                id="tab-systems"
                aria-controls="panel-systems"
                aria-selected="false"
                tabIndex={-1}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 7h13l-4-4" />
                  <path d="M17 17H4l4 4" />
                </svg>
                <span>Systems & EDI</span>
              </button>
            </div>
            <div className="tech-tabs__panel" role="tabpanel" tabIndex={0} id="panel-ai" aria-labelledby="tab-ai">
              <div className="tech-tabs__intro">
                <span className="tech-tabs__icon" aria-hidden="true">
                  <svg
                    data-icon="sparkles"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                    <path d="M19 3v4" />
                    <path d="M17 5h4" />
                  </svg>
                </span>
                <h3>AI & automation</h3>
                <p>
                  We continue to explore AI-assisted medical coding, claims validation, denial analysis, and automation of repetitive
                  administrative activities, with an emphasis on responsible implementation and appropriate human oversight.
                </p>
              </div>
              <div className="why-ui why-ui--check tech-tabs__card">
                <p className="why-ui__title">Areas we are exploring</p>
                <ul>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>AI-assisted medical coding</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Claims validation</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Denial analysis</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Automation</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="tech-tabs__panel" role="tabpanel" tabIndex={0} id="panel-software" aria-labelledby="tab-software" hidden>
              <div className="tech-tabs__intro">
                <span className="tech-tabs__icon" aria-hidden="true">
                  <svg
                    data-icon="code"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m16 18 6-6-6-6" />
                    <path d="m8 6-6 6 6 6" />
                  </svg>
                </span>
                <h3>In-house software</h3>
                <p>
                  Our in-house technology initiatives focus on developing and enhancing solutions for claims management, medical billing,
                  accounts receivable workflows, operational reporting, and performance monitoring.
                </p>
              </div>
              <div className="why-ui why-ui--check tech-tabs__card">
                <p className="why-ui__title">Solutions we build</p>
                <ul>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Claims management</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Medical billing</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Accounts receivable workflows</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Operational reporting</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Performance monitoring</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="tech-tabs__panel" role="tabpanel" tabIndex={0} id="panel-systems" aria-labelledby="tab-systems" hidden>
              <div className="tech-tabs__intro">
                <span className="tech-tabs__icon" aria-hidden="true">
                  <svg
                    data-icon="swap"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 7h13l-4-4" />
                    <path d="M17 17H4l4 4" />
                  </svg>
                </span>
                <h3>Systems & EDI</h3>
                <p>
                  Our teams work across electronic health records, practice management systems, healthcare clearinghouses, payer portals,
                  and provider credentialing platforms, supported by expertise in healthcare Electronic Data Interchange (EDI).
                </p>
              </div>
              <div className="why-ui why-ui--check tech-tabs__card">
                <p className="why-ui__title">Systems we work across</p>
                <ul>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Electronic health records</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Practice management systems</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Clearinghouses</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Payer portals</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Credentialing platforms</span>
                  </li>
                  <li>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>EDI</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="band">
          <div className="section-head section-head--split">
            <h2 className="section-title">Quality Management</h2>
            <p>
              Quality is embedded in our organizational culture and service delivery philosophy. Our quality management approach is built
              around five key principles:
            </p>
          </div>
          <div className="quality-list">
            <div className="card card--value card--sm">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="flow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="8" height="8" x="3" y="3" rx="2" />
                    <path data-draw="" d="M7 11v4a2 2 0 0 0 2 2h4" />
                    <rect width="8" height="8" x="13" y="13" rx="2" />
                  </svg>
                </span>
                <span className="card__num">01</span>
              </div>
              <h3>Process Standardization</h3>
              <p>Documented procedures and structured workflows.</p>
            </div>
            <div className="card card--value card--sm">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="shield"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path data-draw="" d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span className="card__num">02</span>
              </div>
              <h3>Quality Assurance</h3>
              <p>Systematic reviews and performance monitoring.</p>
            </div>
            <div className="card card--value card--sm">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="search"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </span>
                <span className="card__num">03</span>
              </div>
              <h3>Root Cause Analysis</h3>
              <p>Identification of errors and implementation of corrective measures.</p>
            </div>
            <div className="card card--value card--sm">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="chart"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                    <path d="M18 17V9" />
                    <path d="M13 17V5" />
                    <path d="M8 17v-3" />
                  </svg>
                </span>
                <span className="card__num">04</span>
              </div>
              <h3>Performance Measurement</h3>
              <p>Monitoring accuracy, productivity, and turnaround times.</p>
            </div>
            <div className="card card--value card--sm">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="refresh"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                    <path d="M21 3v5h-5" />
                    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                    <path d="M8 16H3v5" />
                  </svg>
                </span>
                <span className="card__num">05</span>
              </div>
              <h3>Continuous Improvement</h3>
              <p>Ongoing training, feedback, and process refinement.</p>
            </div>
          </div>
          <p className="band__note">
            We strive to foster a culture in which quality, accuracy, and accountability are shared responsibilities across the
            organization.
          </p>
        </div>
      </section>
      <section className="section container split split--wide">
        <div className="split__body security">
          <h2 className="section-title">Information Security & Regulatory Compliance</h2>
          <p className="security__lead">
            Protecting sensitive healthcare, financial, and business information is fundamental to our operations.
          </p>
          <p>
            We remain committed to strengthening our information security practices and maintaining a culture of ethical conduct, regulatory
            awareness, and responsible governance.
          </p>
        </div>
        <div className="focus">
          <p className="focus__label">Our approach emphasizes:</p>
          <ul>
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
              <span>Data privacy and confidentiality.</span>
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
              <span>Controlled access to systems and information.</span>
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
              <span>Employee security awareness and professional responsibility.</span>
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
              <span>Applicable HIPAA requirements and healthcare regulations.</span>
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
              <span>Medical billing, coding, and payer-specific guidelines.</span>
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
              <span>Information security risk management.</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section container split split--wide infra">
        <h2 className="section-title">Infrastructure & Business Continuity</h2>
        <div className="split__body">
          <p className="lead-xl">
            Reliable infrastructure and operational resilience are essential to consistent healthcare service delivery.
          </p>
          <p>
            Our infrastructure strategy focuses on technology reliability, network connectivity, data protection, backup arrangements,
            business continuity planning, and scalable operational capabilities.
          </p>
          <ul className="tag-list">
            <li className="tag">Technology reliability</li>
            <li className="tag">Network connectivity</li>
            <li className="tag">Data protection</li>
            <li className="tag">Backup arrangements</li>
            <li className="tag">Business continuity planning</li>
            <li className="tag">Scalable operational capabilities</li>
          </ul>
          <p>
            Through continued investment in technology, infrastructure, and our people, we remain committed to building efficient,
            resilient, and future-ready healthcare operations.
          </p>
        </div>
      </section>
      <section className="section section--band">
        <div className="closing">
          <div className="closing__text closing__text--wide">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Talk to Our Team</h2>
            <p className="closing__lead">
              Learn how our technology, quality management and information security practices can support your healthcare operations.
            </p>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a className="btn btn--outline-dark btn--wrap" href="/services">
              Explore our services
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
