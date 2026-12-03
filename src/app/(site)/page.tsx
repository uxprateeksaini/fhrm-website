import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';
import { StatValue, splitStat } from '@/components/StatValue';
import { getSettings } from '@/lib/settings';
import { ArrowRight } from '@/lib/nav';

export const metadata: Metadata = {
  title: 'FHRM – Healthcare Outsourcing & Revenue Cycle Management',
  description:
    'FHRM is an India-based healthcare outsourcing organization specializing in US healthcare revenue cycle management, medical billing and provider credentialing.',
};

export default async function HomePage() {
  const { stats } = await getSettings();
  const hero = splitStat(stats[0]?.value || '20+');
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/hero-office-sm.webp"
        media="(max-width: 767.98px), (min-width: 1280px) and (max-resolution: 1.15dppx)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/images/hero-office.webp"
        media="(min-width: 768px) and (max-width: 1279.98px), (min-width: 1280px) and (min-resolution: 1.151dppx)"
        fetchPriority="high"
      />
      <section className="section section--hero home-hero">
        <div className="home-hero__text">
          <span className="eyebrow">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            Fidelity Healthcare Receivables Management Pvt Ltd
          </span>
          <h1 className="home-hero__title">
            Healthcare Expertise.
            <br />
            <span className="t-soft">Operational Excellence.</span>
          </h1>
          <p className="home-hero__lead">
            Enabling efficient healthcare operations through specialized expertise, disciplined processes, technology, and a commitment to
            excellence.
          </p>
          <ul className="check-list" aria-label="Our services">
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
              Front-End Revenue Cycle Services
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
              Mid-Revenue Cycle Services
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
              Back-End Revenue Cycle Services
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
              Provider Credentialing & Enrollment
            </li>
          </ul>
          <div className="btn-group">
            <a className="btn btn--primary" href="/services">
              Explore our services
            </a>
            <a className="btn btn--secondary" href="/about">
              About FHRM
            </a>
          </div>
        </div>
        <div className="home-hero__image" role="img" aria-label="Clinician in a white coat holding a stethoscope">
          <div className="home-hero__stat">
            <strong>
              {hero.num}
              {hero.plus && <span className="plus">+</span>}
            </strong>
            <span>{stats[0]?.label}</span>
          </div>
        </div>
      </section>
      <section className="section orgs container" aria-labelledby="orgs-title">
        <h2 className="orgs__label" id="orgs-title">
          Healthcare organizations we support
        </h2>
        <ul className="grid grid--3">
          <li className="org-card">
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
          <li className="org-card">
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
          <li className="org-card">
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
            Hospitals and health systems
          </li>
          <li className="org-card">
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
          <li className="org-card">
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
          <li className="org-card">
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
      <section className="section container about-intro">
        <h2>
          <span className="eyebrow">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            About FHRM
          </span>
        </h2>
        <div className="about-intro__grid">
          <p className="about-intro__statement">
            Fidelity Healthcare Receivables Management Pvt Ltd is an India-based healthcare outsourcing organization specializing in revenue
            cycle management, provider credentialing, and healthcare administrative services for the United States healthcare industry.
          </p>
          <div className="about-intro__side">
            <p>
              We bring together healthcare domain expertise, skilled professionals, structured operational processes, and technology to
              support the complex administrative and financial functions of healthcare organizations. Our approach is built on accuracy,
              accountability, continuous improvement, and consistent operational performance.
            </p>
            <a className="btn btn--secondary" href="/about">
              About FHRM
            </a>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="glance">
          <div className="glance__intro">
            <span className="eyebrow">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              At a glance
            </span>
            <h2 className="section-title">
              FHRM <span className="t-soft">at a Glance</span>
            </h2>
            <p>Two decades of healthcare revenue cycle and credentialing expertise, delivered by dedicated teams in India.</p>
          </div>
          <dl className="glance__grid">
            <div className="glance__item">
              <dt className="stat__label">{stats[0]?.label}</dt>
              <StatValue value={stats[0]?.value ?? ''} />
              <span className="glance__icon" aria-hidden="true">
                <svg
                  data-icon="award"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </span>
            </div>
            <div className="glance__item">
              <dt className="stat__label">{stats[1]?.label}</dt>
              <StatValue value={stats[1]?.value ?? ''} />
              <span className="glance__icon" aria-hidden="true">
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
              </span>
            </div>
            <div className="glance__item">
              <dt className="stat__label">{stats[2]?.label}</dt>
              <StatValue value={stats[2]?.value ?? ''} />
              <span className="glance__icon" aria-hidden="true">
                <svg
                  data-icon="stethoscope"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 2v2" />
                  <path d="M5 2v2" />
                  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                  <path d="M8 15a6 6 0 0 0 12 0v-3" />
                  <circle cx="20" cy="10" r="2" />
                </svg>
              </span>
            </div>
            <div className="glance__item">
              <dt className="stat__label">{stats[3]?.label}</dt>
              <StatValue value={stats[3]?.value ?? ''} />
              <span className="glance__icon" aria-hidden="true">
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
              </span>
            </div>
            <div className="glance__item">
              <dt className="stat__label">{stats[4]?.label}</dt>
              <StatValue value={stats[4]?.value ?? ''} />
              <span className="glance__icon" aria-hidden="true">
                <svg
                  data-icon="monitor"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="14" x="2" y="3" rx="2" />
                  <line x1="8" x2="16" y1="21" y2="21" />
                  <line x1="12" x2="12" y1="17" y2="21" />
                </svg>
              </span>
            </div>
            <div className="glance__item">
              <dt className="stat__label">{stats[5]?.label}</dt>
              <StatValue value={stats[5]?.value ?? ''} />
              <span className="glance__icon" aria-hidden="true">
                <svg
                  data-icon="file-check"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path data-draw="" d="m9 15 2 2 4-4" />
                </svg>
              </span>
            </div>
          </dl>
        </div>
      </section>
      <section className="section container">
        <div className="svc-show">
          <div className="svc-show__intro">
            <span className="eyebrow">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              Our services
            </span>
            <h2 className="section-title">
              Our Service <span className="t-soft">Capabilities</span>
            </h2>
            <p className="svc-show__sub">
              Specialized expertise across the healthcare revenue cycle, from patient intake to credentialing.
            </p>
            <ul className="svc-show__tabs">
              <li>
                <a className="svc-show__tab is-active" href="/front-end-revenue-cycle-services" aria-current="true">
                  <span className="svc-show__tab-num">01</span>
                  <span className="svc-show__tab-title">Front-End Revenue Cycle Services</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="svc-show__progress" aria-hidden="true">
                    <span />
                  </span>
                </a>
              </li>
              <li>
                <a className="svc-show__tab" href="/mid-revenue-cycle-services">
                  <span className="svc-show__tab-num">02</span>
                  <span className="svc-show__tab-title">Mid-Revenue Cycle Services</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="svc-show__progress" aria-hidden="true">
                    <span />
                  </span>
                </a>
              </li>
              <li>
                <a className="svc-show__tab" href="/back-end-revenue-cycle-services">
                  <span className="svc-show__tab-num">03</span>
                  <span className="svc-show__tab-title">Back-End Revenue Cycle Services</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="svc-show__progress" aria-hidden="true">
                    <span />
                  </span>
                </a>
              </li>
              <li>
                <a className="svc-show__tab" href="/provider-credentialing-enrollment">
                  <span className="svc-show__tab-num">04</span>
                  <span className="svc-show__tab-title">Provider Credentialing & Enrollment</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="svc-show__progress" aria-hidden="true">
                    <span />
                  </span>
                </a>
              </li>
            </ul>
            <a className="link-arrow" href="/services">
              <span className="link-text">View all services</span>
              <span className="link-arrow__chip">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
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
          <div className="svc-show__card">
            <button className="svc-show__toggle" type="button" aria-pressed="false" aria-label="Pause the service tour">
              <svg className="svc-show__pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
              <svg className="svc-show__play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            </button>
            <div className="svc-show__pane is-active" id="svc-pane-0">
              <div className="svc-show__media">
                <img
                  src="/images/svc-front-end-sm.webp"
                  srcSet="/images/svc-front-end-sm.webp 960w, /images/svc-front-end.webp 1920w"
                  sizes="(min-width: 1280px) 584px, (min-width: 1024px) 45vw, (min-width: 768px) calc(100vw - 130px), calc(100vw - 82px)"
                  alt=""
                  width="1920"
                  height="640"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="svc-show__head">
                <span className="svc-show__icon">
                  <svg
                    data-icon="calendar"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 2v4" />
                    <path d="M16 2v4" />
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M3 10h18" />
                    <path data-draw="" d="m9 16 2 2 4-4" />
                  </svg>
                </span>
                <div>
                  <p className="svc-show__name">Front-End Revenue Cycle Services</p>
                  <p className="svc-show__status">
                    <span className="svc-show__dot" />
                    Service 01 of 04
                  </p>
                </div>
              </div>
              <p className="svc-show__lead">Patient information, insurance verification and authorization management.</p>
              <div className="svc-show__cycle" role="img" aria-label="Revenue cycle position: Front-end, stage 1 of 4">
                <div className="svc-show__bar">
                  <span className="is-on" />
                  <span />
                  <span />
                  <span />
                </div>
                <ul className="svc-show__legend">
                  <li className="is-on">
                    <span />
                    Front-end
                  </li>
                  <li>
                    <span />
                    Mid-revenue
                  </li>
                  <li>
                    <span />
                    Back-end
                  </li>
                  <li>
                    <span />
                    Credentialing
                  </li>
                </ul>
              </div>
              <ul className="svc-show__chips">
                <li style={{ '--i': '0' } as React.CSSProperties}>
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
                  Patient information
                </li>
                <li style={{ '--i': '1' } as React.CSSProperties}>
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
                  Insurance verification
                </li>
                <li style={{ '--i': '2' } as React.CSSProperties}>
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
                  Authorization management
                </li>
              </ul>
            </div>
            <div className="svc-show__pane" id="svc-pane-1" aria-hidden="true">
              <div className="svc-show__media">
                <img
                  src="/images/svc-mid-revenue-sm.webp"
                  srcSet="/images/svc-mid-revenue-sm.webp 960w, /images/svc-mid-revenue.webp 1920w"
                  sizes="(min-width: 1280px) 584px, (min-width: 1024px) 45vw, (min-width: 768px) calc(100vw - 130px), calc(100vw - 82px)"
                  alt=""
                  width="1920"
                  height="640"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="svc-show__head">
                <span className="svc-show__icon">
                  <svg
                    data-icon="file-code"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 12.5 8 15l2 2.5" />
                    <path d="m14 12.5 2 2.5-2 2.5" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
                  </svg>
                </span>
                <div>
                  <p className="svc-show__name">Mid-Revenue Cycle Services</p>
                  <p className="svc-show__status">
                    <span className="svc-show__dot" />
                    Service 02 of 04
                  </p>
                </div>
              </div>
              <p className="svc-show__lead">Medical coding, charge capture, claims preparation and submission.</p>
              <div className="svc-show__cycle" role="img" aria-label="Revenue cycle position: Mid-revenue, stage 2 of 4">
                <div className="svc-show__bar">
                  <span />
                  <span className="is-on" />
                  <span />
                  <span />
                </div>
                <ul className="svc-show__legend">
                  <li>
                    <span />
                    Front-end
                  </li>
                  <li className="is-on">
                    <span />
                    Mid-revenue
                  </li>
                  <li>
                    <span />
                    Back-end
                  </li>
                  <li>
                    <span />
                    Credentialing
                  </li>
                </ul>
              </div>
              <ul className="svc-show__chips">
                <li style={{ '--i': '0' } as React.CSSProperties}>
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
                  Medical coding
                </li>
                <li style={{ '--i': '1' } as React.CSSProperties}>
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
                  Charge capture
                </li>
                <li style={{ '--i': '2' } as React.CSSProperties}>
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
                  Claims preparation and submission
                </li>
              </ul>
            </div>
            <div className="svc-show__pane" id="svc-pane-2" aria-hidden="true">
              <div className="svc-show__media">
                <img
                  src="/images/svc-back-end-sm.webp"
                  srcSet="/images/svc-back-end-sm.webp 960w, /images/svc-back-end.webp 1920w"
                  sizes="(min-width: 1280px) 584px, (min-width: 1024px) 45vw, (min-width: 768px) calc(100vw - 130px), calc(100vw - 82px)"
                  alt=""
                  width="1920"
                  height="640"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="svc-show__head">
                <span className="svc-show__icon">
                  <svg
                    data-icon="card"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <line x1="2" x2="22" y1="10" y2="10" />
                  </svg>
                </span>
                <div>
                  <p className="svc-show__name">Back-End Revenue Cycle Services</p>
                  <p className="svc-show__status">
                    <span className="svc-show__dot" />
                    Service 03 of 04
                  </p>
                </div>
              </div>
              <p className="svc-show__lead">Payment posting, accounts receivable, denial management and reconciliation.</p>
              <div className="svc-show__cycle" role="img" aria-label="Revenue cycle position: Back-end, stage 3 of 4">
                <div className="svc-show__bar">
                  <span />
                  <span />
                  <span className="is-on" />
                  <span />
                </div>
                <ul className="svc-show__legend">
                  <li>
                    <span />
                    Front-end
                  </li>
                  <li>
                    <span />
                    Mid-revenue
                  </li>
                  <li className="is-on">
                    <span />
                    Back-end
                  </li>
                  <li>
                    <span />
                    Credentialing
                  </li>
                </ul>
              </div>
              <ul className="svc-show__chips">
                <li style={{ '--i': '0' } as React.CSSProperties}>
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
                  Payment posting
                </li>
                <li style={{ '--i': '1' } as React.CSSProperties}>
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
                  Accounts receivable
                </li>
                <li style={{ '--i': '2' } as React.CSSProperties}>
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
                  Denial management
                </li>
                <li style={{ '--i': '3' } as React.CSSProperties}>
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
                  Reconciliation
                </li>
              </ul>
            </div>
            <div className="svc-show__pane" id="svc-pane-3" aria-hidden="true">
              <div className="svc-show__media">
                <img
                  src="/images/svc-credentialing-sm.webp"
                  srcSet="/images/svc-credentialing-sm.webp 960w, /images/svc-credentialing.webp 1920w"
                  sizes="(min-width: 1280px) 584px, (min-width: 1024px) 45vw, (min-width: 768px) calc(100vw - 130px), calc(100vw - 82px)"
                  alt=""
                  width="1920"
                  height="640"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="svc-show__head">
                <span className="svc-show__icon">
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
                <div>
                  <p className="svc-show__name">Provider Credentialing & Enrollment</p>
                  <p className="svc-show__status">
                    <span className="svc-show__dot" />
                    Service 04 of 04
                  </p>
                </div>
              </div>
              <p className="svc-show__lead">Credentialing, payer enrollment, recredentialing and provider information management.</p>
              <div className="svc-show__cycle" role="img" aria-label="Revenue cycle position: Credentialing, stage 4 of 4">
                <div className="svc-show__bar">
                  <span />
                  <span />
                  <span />
                  <span className="is-on" />
                </div>
                <ul className="svc-show__legend">
                  <li>
                    <span />
                    Front-end
                  </li>
                  <li>
                    <span />
                    Mid-revenue
                  </li>
                  <li>
                    <span />
                    Back-end
                  </li>
                  <li className="is-on">
                    <span />
                    Credentialing
                  </li>
                </ul>
              </div>
              <ul className="svc-show__chips">
                <li style={{ '--i': '0' } as React.CSSProperties}>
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
                  Credentialing
                </li>
                <li style={{ '--i': '1' } as React.CSSProperties}>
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
                  Payer enrollment
                </li>
                <li style={{ '--i': '2' } as React.CSSProperties}>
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
                  Recredentialing
                </li>
                <li style={{ '--i': '3' } as React.CSSProperties}>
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
                  Provider information management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="why">
          <div className="why__head">
            <span className="eyebrow">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              Why FHRM
            </span>
            <h2 className="section-title">
              Built on Expertise. <span className="t-soft">Driven by Excellence.</span>
            </h2>
          </div>
          <div className="why__grid">
            <article className="why-card">
              <span className="why-card__icon">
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
              <h3>Processes & Technology</h3>
              <p>Structured, technology-enabled workflows promoting accuracy, consistency and visibility.</p>
              <div className="why-ui" data-live="">
                <p className="why-ui__title" aria-hidden="true">
                  Claim workflow
                </p>
                <ul aria-hidden="true">
                  <li className="why-ui__row is-done">
                    <span className="why-ui__state">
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
                    </span>
                    <span>Eligibility verified</span>
                    <em>Completed</em>
                  </li>
                  <li className="why-ui__row is-done">
                    <span className="why-ui__state">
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
                    </span>
                    <span>Coding reviewed</span>
                    <em>Completed</em>
                  </li>
                  <li className="why-ui__row is-done">
                    <span className="why-ui__state">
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
                    </span>
                    <span>Claim submitted</span>
                    <em>Completed</em>
                  </li>
                  <li className="why-ui__row is-active">
                    <span className="why-ui__state">
                      <i />
                    </span>
                    <span>Payment posting</span>
                    <em>In progress</em>
                  </li>
                </ul>
                <a className="why-ui__link" href="/services#how-we-work">
                  See how we work
                  <ArrowRight />
                </a>
              </div>
            </article>
            <article className="why-card why-card--photo">
              <img src="/images/hero-about.webp" alt="" width="1024" height="1024" loading="lazy" decoding="async" />
              <div className="why-card__overlay">
                <span className="why-card__icon">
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
                </span>
                <h3>People</h3>
                <p>Skilled professionals, continuous learning and accountability.</p>
                <p className="why-card__stat">
                  <strong>
                    20<span className="plus">+</span>
                  </strong>{' '}
                  years of healthcare experience
                </p>
              </div>
            </article>
            <article className="why-card">
              <span className="why-card__icon">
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
                  <path d="m9 12 2 2 4-4" data-draw="" />
                </svg>
              </span>
              <h3>Quality & Compliance</h3>
              <p>Professional standards, confidentiality and responsible healthcare operations.</p>
              <div className="why-ui why-ui--check">
                <p className="why-ui__title">Our approach emphasizes</p>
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
                    <span>Data privacy and confidentiality</span>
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
                    <span>Controlled access to systems</span>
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
                    <span>Quality assurance reviews</span>
                  </li>
                </ul>
                <a className="why-ui__link" href="/technology-quality-compliance">
                  See our approach
                  <span className="sr-only"> to technology, quality and compliance</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="people-section">
          <div className="people-section__text">
            <span className="eyebrow">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              Life at FHRM
            </span>
            <h2>
              Our People, <span className="t-soft">Our Strength</span>
            </h2>
            <p>
              We strive to create an environment where individuals develop their expertise, contribute meaningfully and build rewarding
              careers. Our culture encourages collaboration, integrity and shared responsibility.
            </p>
            <ul className="people-section__points">
              <li>
                <span className="people-section__icon">
                  <svg
                    data-icon="cap"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                </span>
                Continuous learning
              </li>
              <li>
                <span className="people-section__icon">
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
                </span>
                Collaborative teams
              </li>
              <li>
                <span className="people-section__icon">
                  <svg
                    data-icon="award"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  </svg>
                </span>
                Recognition
              </li>
            </ul>
            <div className="btn-group">
              <a className="btn btn--primary" href="/people-culture">
                Life at FHRM
              </a>
              <a className="btn btn--secondary" href="/careers">
                Explore careers
              </a>
            </div>
          </div>
          <div className="people-section__media">
            <img
              className="people-section__tile people-section__tile--team"
              src="/images/home-people.webp"
              alt="FHRM team members working together at their desks"
              width="1040"
              height="1000"
              loading="lazy"
              decoding="async"
            />
            <div className="people-section__tile people-section__tile--brand">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <p>
                Grow.
                <br />
                Learn.
                <br />
                <span className="t-soft">Belong.</span>
              </p>
            </div>
            <img
              className="people-section__tile"
              src="/images/people-workplace-4.webp"
              alt=""
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
            />
            <img
              className="people-section__tile"
              src="/images/people-event-3.webp"
              alt=""
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div
          className="closing"
          style={{ '--bg': "url('/images/hero-about.webp')", '--bg-sm': "url('/images/closing-about-sm.webp')" } as React.CSSProperties}
        >
          <div className="closing__text">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Connect with FHRM</h2>
            <p>
              We welcome inquiries from prospective employees, business partners, and other stakeholders interested in learning more about
              Fidelity Healthcare Receivables Management Pvt Ltd (FHRM).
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
