import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';
import { Milestones } from '@/components/Milestones';
import { getMilestones } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Fidelity Healthcare Receivables Management',
  description:
    'Fidelity Healthcare Receivables Management Pvt Ltd (FHRM) is an established healthcare outsourcing organization based in India, specializing in revenue…',
};

export default async function AboutPage() {
  const milestones = await getMilestones();
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-about-wide-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-about.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero hero">
        <div
          className="hero__image"
          style={{ '--bg': "url('/images/hero-about.webp')", '--bg-sm': "url('/images/hero-about-wide-sm.webp')" } as React.CSSProperties}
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
            About Us
          </span>
          <h1 className="hero__title">
            Two Decades of <span className="t-soft">Healthcare Expertise</span>
          </h1>
          <p className="hero__lead">
            Fidelity Healthcare Receivables Management Pvt Ltd (FHRM) is an established healthcare outsourcing organization based in India,
            specializing in revenue cycle management, medical billing, provider credentialing, and healthcare administrative services for
            the US healthcare industry.
          </p>
          <p className="hero__text">
            With over 20 years of experience, FHRM combines specialized healthcare expertise, experienced leadership, skilled professionals,
            and technology-enabled processes to support the complex administrative and financial requirements of the healthcare industry.
          </p>
        </div>
      </section>
      <section className="section container journey">
        <div className="split">
          <div className="split__head">
            <h2 className="section-title">Our Journey</h2>
            <ul className="tag-list">
              <li className="tag">People</li>
              <li className="tag">Technology</li>
              <li className="tag">Infrastructure</li>
              <li className="tag">Operational capabilities</li>
            </ul>
          </div>
          <div className="split__body">
            <p className="statement">
              Founded on the principles of integrity, professional excellence, and accountability, FHRM has evolved into a multidisciplinary
              healthcare operations organization.
            </p>
            <p>
              Our growth has been shaped by continuous investment in people, technology, infrastructure, and operational capabilities. As
              the healthcare industry evolves, we remain focused on innovation, professional development, and sustainable long-term growth.
            </p>
          </div>
        </div>
        <Milestones items={milestones} />
      </section>
      <section className="section container">
        <div className="grid grid--2 mv">
          <div className="mv__card mv__card--navy">
            <span className="icon-tile icon-tile--56">
              <svg
                data-icon="target"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </span>
            <h3>Our Mission</h3>
            <p>
              To deliver excellence in healthcare operations by combining specialized expertise, skilled professionals, disciplined
              processes, and innovative technology while upholding the highest standards of integrity, quality, and accountability.
            </p>
          </div>
          <div className="mv__card">
            <span className="icon-tile icon-tile--56">
              <svg
                data-icon="eye"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <h3>Our Vision</h3>
            <p>
              To be recognized as a leading healthcare outsourcing organization, distinguished by its domain expertise, operational
              excellence, technological innovation, exceptional talent, and commitment to sustainable growth.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="band">
          <div className="section-head">
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid grid--3 grid--24">
            <div className="card card--value">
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
                <span className="card__num">01</span>
              </div>
              <h3>Integrity</h3>
              <p>Conducting business with honesty, transparency, and ethical responsibility.</p>
            </div>
            <div className="card card--value">
              <div className="card__top">
                <span className="icon-tile">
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
                <span className="card__num">02</span>
              </div>
              <h3>Excellence</h3>
              <p>Striving for quality, accuracy, professionalism, and continuous improvement.</p>
            </div>
            <div className="card card--value">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="clipboard"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <path data-draw="" d="m9 14 2 2 4-4" />
                  </svg>
                </span>
                <span className="card__num">03</span>
              </div>
              <h3>Accountability</h3>
              <p>Taking ownership of our responsibilities, decisions, and outcomes.</p>
            </div>
            <div className="card card--value">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="heart"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
                <span className="card__num">04</span>
              </div>
              <h3>People First</h3>
              <p>Fostering mutual respect, professional development, and individual growth.</p>
            </div>
            <div className="card card--value">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="bulb"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                  </svg>
                </span>
                <span className="card__num">05</span>
              </div>
              <h3>Innovation</h3>
              <p>Embracing technology, new ideas, and better ways of working.</p>
            </div>
            <div className="card card--value">
              <div className="card__top">
                <span className="icon-tile">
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
                <span className="card__num">06</span>
              </div>
              <h3>Collaboration</h3>
              <p>Encouraging teamwork, shared knowledge, and collective success.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="band band--navy">
          <span className="brand-bar band__bar" aria-hidden="true" />
          <h2 className="section-title band__title">What Defines FHRM</h2>
          <ul className="ticks ticks--2col">
            <li>
              <span className="check-badge check-badge--dark" aria-hidden="true">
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
              <span>Over two decades of healthcare industry experience.</span>
            </li>
            <li>
              <span className="check-badge check-badge--dark" aria-hidden="true">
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
              <span>Experienced leadership and specialized professionals.</span>
            </li>
            <li>
              <span className="check-badge check-badge--dark" aria-hidden="true">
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
              <span>Comprehensive revenue cycle and credentialing capabilities.</span>
            </li>
            <li>
              <span className="check-badge check-badge--dark" aria-hidden="true">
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
              <span>Technology-enabled operations and intelligent automation.</span>
            </li>
            <li>
              <span className="check-badge check-badge--dark" aria-hidden="true">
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
              <span>Commitment to quality, confidentiality, and compliance.</span>
            </li>
            <li>
              <span className="check-badge check-badge--dark" aria-hidden="true">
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
              <span>Scalable and professionally managed operations.</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="section section--band">
        <div className="band band--accent">
          <div className="split">
            <h2 className="section-title">Looking Ahead</h2>
            <div className="split__body">
              <p className="lead-xl">
                As the healthcare industry continues to evolve, we remain committed to strengthening our capabilities, investing in
                technology and artificial intelligence, developing our people, and building a resilient, future-ready organization.
              </p>
              <p>Our focus is on responsible growth and creating sustainable long-term value for all our stakeholders.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="closing">
          <div className="closing__text closing__text--wide">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Work with FHRM</h2>
            <p className="closing__lead">
              Talk to our team about revenue cycle management, provider credentialing and healthcare administrative support for your organization.
            </p>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a className="btn btn--outline-dark btn--wrap" href="/leadership">
              Meet our leadership
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
