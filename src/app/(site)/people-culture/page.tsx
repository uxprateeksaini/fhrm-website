import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';
import { Gallery } from '@/components/Gallery';
import { getGallery } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Our People & Workplace Culture – FHRM',
  description: 'At Fidelity Healthcare Receivables Management Pvt Ltd (FHRM), our people are at the heart of everything we do.',
};

export default async function PeopleCulturePage() {
  const [workplace, events] = await Promise.all([getGallery('workplace'), getGallery('events')]);
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-people-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-people.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero hero">
        <div
          className="hero__image"
          style={{ '--bg': "url('/images/hero-people.webp')", '--bg-sm': "url('/images/hero-people-sm.webp')" } as React.CSSProperties}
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
            Our People & Culture
          </span>
          <h1 className="hero__title">
            Life at FHRM — <span className="t-soft">Grow. Learn. Belong.</span>
          </h1>
          <p className="hero__lead">
            At Fidelity Healthcare Receivables Management Pvt Ltd (FHRM), our people are at the heart of everything we do.
          </p>
          <p className="hero__text">
            We believe that a successful organization is built by talented individuals who share a commitment to excellence, integrity,
            collaboration, and continuous learning.
          </p>
          <p className="hero__text">
            Our workplace encourages individuals to develop their potential, embrace new opportunities, build meaningful professional
            relationships, and grow alongside the organization.
          </p>
        </div>
      </section>
      <section className="section container">
        <div className="split">
          <h2 className="section-title">Our Workplace</h2>
          <div className="split__body">
            <p className="lead-xl">
              We strive to create a professional, welcoming, and collaborative work environment where individuals feel valued, respected,
              and empowered to contribute.
            </p>
            <p>
              Our offices bring together healthcare professionals, technology specialists, and experienced leaders working towards shared
              organizational goals.
            </p>
          </div>
        </div>
        <Gallery id="workplace" items={workplace} />
      </section>
      <section className="section container split learning">
        <div className="split__body">
          <h2 className="section-title">Learning & Professional Development</h2>
          <p>We believe that continuous learning is essential to individual and organizational growth.</p>
          <p>We encourage our employees to expand their knowledge, embrace new responsibilities, and build rewarding long-term careers.</p>
        </div>
        <div>
          <p className="focus__label">Our focus on professional development includes:</p>
          <ol className="numbered">
            <li>
              <span>01</span>Healthcare domain and process-specific training.
            </li>
            <li>
              <span>02</span>Technology and systems training.
            </li>
            <li>
              <span>03</span>Professional and interpersonal skills development.
            </li>
            <li>
              <span>04</span>Leadership development.
            </li>
            <li>
              <span>05</span>Continuous feedback and performance improvement.
            </li>
          </ol>
        </div>
      </section>
      <section className="section section--band">
        <div className="band">
          <div className="split">
            <h2 className="section-title">Employee Well‑Being & Benefits</h2>
            <div className="split__body">
              <p className="lead-xl">We recognize the importance of supporting our employees both professionally and personally.</p>
              <p>
                Our approach to employee well-being emphasizes welfare initiatives, professional development, recognition, workplace
                engagement, and a respectful and supportive working environment.
              </p>
            </div>
          </div>
          <div className="grid grid--5 grid--16 wellbeing">
            <div className="card card--sm wb-card">
              <span className="icon-tile icon-tile--48">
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
              <h3>Welfare initiatives</h3>
            </div>
            <div className="card card--sm wb-card">
              <span className="icon-tile icon-tile--48">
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
              <h3>Professional development</h3>
            </div>
            <div className="card card--sm wb-card">
              <span className="icon-tile icon-tile--48">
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
              <h3>Recognition</h3>
            </div>
            <div className="card card--sm wb-card">
              <span className="icon-tile icon-tile--48">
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
              <h3>Workplace engagement</h3>
            </div>
            <div className="card card--sm wb-card">
              <span className="icon-tile icon-tile--48">
                <svg
                  data-icon="shield-plain"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
              </span>
              <h3>Respectful and supportive working environment</h3>
            </div>
          </div>
        </div>
      </section>
      <section className="section container rewards">
        <div className="rewards__image">
          <img src="/images/people-awards.webp" alt="Silver star award trophy" width="588" height="400" loading="lazy" decoding="async" />
        </div>
        <div className="split__body">
          <h2 className="section-title">Rewards & Recognition</h2>
          <p className="lead-xl">We believe in recognizing dedication, performance, innovation, teamwork, and long-term contributions.</p>
          <p>
            Celebrating individual and team achievements is an important part of our culture and reflects our appreciation for the people
            who contribute to our success.
          </p>
        </div>
      </section>
      <section className="section section--band">
        <div className="band band--navy events">
          <div className="ai-band__head">
            <div>
              <span className="brand-bar band__bar" aria-hidden="true" />
              <h2 className="section-title">Life at FHRM — Events & Celebrations</h2>
            </div>
            <div className="split__body">
              <p className="events__lead">
                Beyond our professional responsibilities, we believe in creating opportunities for our people to connect, celebrate, and
                build lasting relationships.
              </p>
              <p>
                From festive celebrations and team activities to employee recognition events and company milestones, these shared
                experiences bring our people together and strengthen our workplace culture.
              </p>
            </div>
          </div>
          <Gallery id="events" items={events} />
        </div>
      </section>
      <section className="section section--band">
        <div className="band">
          <div className="section-head section-head--split">
            <h2 className="section-title">Our People, Our Stories</h2>
            <p>
              Every individual brings a unique perspective and journey to Fidelity. We celebrate the experiences, achievements, and
              professional growth of our people.
            </p>
          </div>
          <div className="grid grid--3 stories">
            <figure className="story">
              <blockquote className="placeholder">[Employee testimonial]</blockquote>
              <figcaption>
                <span className="story__avatar" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </span>
                <span className="placeholder">
                  [Employee name]
                  <br />
                  [Role]
                </span>
              </figcaption>
            </figure>
            <figure className="story">
              <blockquote className="placeholder">[Employee testimonial]</blockquote>
              <figcaption>
                <span className="story__avatar" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </span>
                <span className="placeholder">
                  [Employee name]
                  <br />
                  [Role]
                </span>
              </figcaption>
            </figure>
            <figure className="story">
              <blockquote className="placeholder">[Employee testimonial]</blockquote>
              <figcaption>
                <span className="story__avatar" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </span>
                <span className="placeholder">
                  [Employee name]
                  <br />
                  [Role]
                </span>
              </figcaption>
            </figure>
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
            <h2>Grow with Us</h2>
            <p>
              Join an organization that values expertise, encourages learning, recognizes contributions, and believes in growing together.
            </p>
          </div>
          <div className="closing__actions">
            <a className="btn btn--light btn--wrap" href="/careers">
              Explore careers
            </a>
            <a className="btn btn--outline-dark btn--wrap" href="/careers#apply">
              Submit your resume
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
