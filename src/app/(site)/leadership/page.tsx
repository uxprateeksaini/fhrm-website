import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';
import { Leaders } from '@/components/Leaders';
import { getLeaders } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Leadership & Management Team – FHRM',
  description:
    "FHRM's leadership is focused on building a professionally managed organization that combines healthcare expertise, operational discipline, innovation and…",
};

export default async function LeadershipPage() {
  const leaders = await getLeaders();
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-leadership-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-leadership.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero hero">
        <div
          className="hero__image"
          style={
            { '--bg': "url('/images/hero-leadership.webp')", '--bg-sm': "url('/images/hero-leadership-sm.webp')" } as React.CSSProperties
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
            Leadership
          </span>
          <h1 className="hero__title">
            Experience. Vision. <span className="t-soft">Accountability.</span>
          </h1>
          <p className="hero__lead">
            FHRM&apos;s leadership is focused on building a professionally managed organization that combines healthcare expertise,
            operational discipline, innovation and sustainable growth.
          </p>
          <p className="hero__text">
            Our leadership team brings together experience across healthcare operations, business management, technology, finance, human
            resources and organizational development. Through strategic direction and operational oversight, our leaders work towards
            strengthening capabilities, developing talent and maintaining professional standards.
          </p>
        </div>
      </section>
      <section className="section container leaders">
        <h2 className="section-title">Our Leadership</h2>
        <Leaders leaders={leaders} />
      </section>
      <dialog className="leader-dialog" aria-labelledby="leader-dialog-name">
        <div className="leader-dialog__inner">
          <button className="leader-dialog__close" type="button" aria-label="Close" data-leader-close="">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
          <div className="leader-dialog__head">
            <span className="leader-dialog__avatar" aria-hidden="true" />
            <div>
              <h2 className="leader-dialog__name" id="leader-dialog-name" />
              <p className="leader-dialog__role" />
              <a className="leader-linkedin leader-dialog__linkedin" href="#" target="_blank" rel="noopener noreferrer" data-linkedin="">
                <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                  <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
          <div className="leader-dialog__bio" />
        </div>
      </dialog>
      <section className="section section--band">
        <div
          className="closing"
          style={{ '--bg': "url('/images/hero-people.webp')", '--bg-sm': "url('/images/hero-people-sm.webp')" } as React.CSSProperties}
        >
          <div className="closing__text closing__text--wide">
            <span className="brand-bar" aria-hidden="true" />
            <h2>Our Leadership Philosophy</h2>
            <p className="closing__lead">
              Effective leadership extends beyond business performance. It involves creating a culture of integrity, accountability,
              collaboration and continuous improvement.
            </p>
            <p>
              Our management approach emphasizes clear responsibilities, informed decision-making, employee development and alignment with
              organizational objectives.
            </p>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/contact">
              Contact us
            </a>
            <a className="btn btn--outline-dark btn--wrap" href="/about">
              About FHRM
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
