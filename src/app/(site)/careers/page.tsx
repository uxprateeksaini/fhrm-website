import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';
import { FormSubmit } from '@/components/FormSubmit';
import { FormTrap } from '@/components/FormTrap';
import { GENERAL_APPLICATION } from '@/lib/forms-shared';
import { JobCards, JobFilter, RoleTiles } from '@/components/JobsList';
import { getOpenJobs } from '@/lib/jobs';

export const metadata: Metadata = {
  title: 'Careers in Healthcare RCM & Medical Billing – FHRM',
  description:
    'At Fidelity Healthcare Receivables Management Pvt Ltd (FHRM), we believe that our people are the foundation of our success.',
};

export default async function CareersPage() {
  const jobs = await getOpenJobs();
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-careers-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-careers.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero hero">
        <div
          className="hero__image"
          style={{ '--bg': "url('/images/hero-careers.webp')", '--bg-sm': "url('/images/hero-careers-sm.webp')" } as React.CSSProperties}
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
            Careers
          </span>
          <h1 className="hero__title">
            Build Your Future <span className="t-soft">with FHRM</span>
          </h1>
          <p className="hero__lead">
            At Fidelity Healthcare Receivables Management Pvt Ltd (FHRM), we believe that our people are the foundation of our success.
          </p>
          <p className="hero__text">
            We offer opportunities for individuals who are passionate about healthcare, technology, innovation, and professional excellence.
            Whether you are beginning your career or looking to take the next step in your professional journey, FHRM provides an
            environment that encourages learning, collaboration, and growth.
          </p>
          <div className="btn-group">
            <a className="btn btn--primary" href="#openings">
              View openings
            </a>
            <a className="btn btn--secondary" href="#apply">
              Submit your resume
            </a>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="band">
          <div className="section-head">
            <h2 className="section-title">Why Join FHRM?</h2>
          </div>
          <div className="grid grid--3">
            <div className="card card--why">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="trend"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </span>
                <span className="card__num">01</span>
              </div>
              <h3>Opportunities for professional and career advancement.</h3>
            </div>
            <div className="card card--why">
              <div className="card__top">
                <span className="icon-tile">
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
                <span className="card__num">02</span>
              </div>
              <h3>Continuous learning and skill development.</h3>
            </div>
            <div className="card card--why">
              <div className="card__top">
                <span className="icon-tile">
                  <svg
                    data-icon="globe"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                </span>
                <span className="card__num">03</span>
              </div>
              <h3>Exposure to the US healthcare industry.</h3>
            </div>
            <div className="card card--why">
              <div className="card__top">
                <span className="icon-tile">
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
                <span className="card__num">04</span>
              </div>
              <h3>Technology-driven work environment.</h3>
            </div>
            <div className="card card--why">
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
                <span className="card__num">05</span>
              </div>
              <h3>Collaborative and supportive workplace culture.</h3>
            </div>
            <div className="card card--why">
              <div className="card__top">
                <span className="icon-tile">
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
                <span className="card__num">06</span>
              </div>
              <h3>Opportunities to work with experienced healthcare professionals.</h3>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="band band--navy">
          <div className="section-head section-head--split">
            <div>
              <span className="brand-bar band__bar" aria-hidden="true" />
              <h2 className="section-title">Career Opportunities</h2>
            </div>
            <p>We offer career opportunities across various business functions, including:</p>
          </div>
          <RoleTiles jobs={jobs} />
        </div>
      </section>
      <section className="section container split split--jobs" id="openings">
        <div className="split__body">
          <h2 className="section-title">Current Job Openings</h2>
          <p>
            Explore our current career opportunities and find a role that aligns with your experience, skills, and professional aspirations.
          </p>
          <JobFilter jobs={jobs} />
        </div>
        <JobCards jobs={jobs} />
      </section>
      <section className="section section--band" id="apply">
        <div className="band">
          <div className="split split--jobs split--apply">
            <div className="split__body">
              <h2 className="section-title">Don&apos;t See a Suitable Opening?</h2>
              <p className="text-strong">We are always interested in connecting with talented and motivated professionals.</p>
              <p>
                If you do not find a suitable opportunity among our current openings, we encourage you to submit your resume. Our Human
                Resources team may contact you when a position matching your qualifications and experience becomes available.
              </p>
              <ol className="apply-steps">
                <li>
                  <span>01</span>Share your details and resume using the form.
                </li>
                <li>
                  <span>02</span>Our Human Resources team reviews your profile.
                </li>
                <li>
                  <span>03</span>We contact you when a matching position becomes available.
                </li>
              </ol>
              <p className="apply-alt">
                Prefer email? Send your resume to <a href="mailto:hr@fhrmpl.com">hr@fhrmpl.com</a>
              </p>
            </div>
            <div className="form-card" id="apply-form">
              <h3>Submit your resume</h3>
              <p className="apply-role" hidden>
                Applying for <strong />
                <button className="apply-role__change" type="button">
                  Change
                </button>
              </p>
              <form className="form" action="/application-confirmation" method="post" encType="multipart/form-data" data-form="application">
                <FormTrap />
                <fieldset className="form__group">
                  <legend className="form__legend">
                    <span>01</span>Personal details
                  </legend>
                  <div className="field">
                    <label htmlFor="full-name">Full name</label>
                    <input id="full-name" maxLength={80} name="full-name" type="text" placeholder="Enter full name" required autoComplete="name" />
                    <p className="field__error" id="full-name-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" maxLength={100} name="email" type="email" placeholder="name@example.com" required autoComplete="email" />
                    <p className="field__error" id="email-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="mobile">Mobile</label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      inputMode="tel"
                      maxLength={20}
                      placeholder="Enter mobile number"
                      required
                      autoComplete="tel"
                    />
                    <p className="field__error" id="mobile-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="city">Current city</label>
                    <input id="city" maxLength={60} name="city" type="text" placeholder="Enter current city" required autoComplete="address-level2" />
                    <p className="field__error" id="city-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                </fieldset>
                <fieldset className="form__group">
                  <legend className="form__legend">
                    <span>02</span>Role & experience
                  </legend>
                  <div className="field">
                    <label htmlFor="position">Position</label>
                    <select id="position" name="position" required defaultValue="">
                      <option value="" disabled>
                        Select a position
                      </option>
                      {jobs.map((j) => (
                        <option key={j.id}>{j.title}</option>
                      ))}
                      <option>{GENERAL_APPLICATION}</option>
                    </select>
                    <p className="field__error" id="position-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="qualification">Highest qualification</label>
                    <input id="qualification" data-kind="text" minLength={2} maxLength={100} name="qualification" type="text" placeholder="Enter highest qualification" required />
                    <p className="field__error" id="qualification-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="total-experience">Total experience</label>
                    <input id="total-experience" data-kind="experience" inputMode="decimal" autoComplete="off" maxLength={5} name="total-experience" type="text" placeholder="e.g. 3 years" required />
                    <p className="field__error" id="total-experience-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="relevant-experience">
                      Relevant experience <span className="optional">(optional)</span>
                    </label>
                    <input id="relevant-experience" data-kind="experience" inputMode="decimal" autoComplete="off" maxLength={5} name="relevant-experience" type="text" placeholder="e.g. 2 years" />
                    <p className="field__error" id="relevant-experience-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="employer">
                      Current employer <span className="optional">(optional)</span>
                    </label>
                    <input id="employer" data-kind="text" maxLength={100} name="employer" type="text" placeholder="Enter current employer" />
                    <p className="field__error" id="employer-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="notice">
                      Notice period <span className="optional">(optional)</span>
                    </label>
                    <input id="notice" data-kind="days" inputMode="numeric" autoComplete="off" maxLength={3} name="notice" type="text" placeholder="e.g. 30 days" />
                    <p className="field__error" id="notice-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                </fieldset>
                <fieldset className="form__group">
                  <legend className="form__legend">
                    <span>03</span>Resume
                  </legend>
                  <div className="field form__full">
                    <span className="field__label" id="resume-label">
                      Resume
                    </span>
                    <label className="upload">
                      <input type="file" name="resume" accept=".pdf,.doc,.docx" data-max-mb="5" required aria-labelledby="resume-label" />
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 3v12" />
                        <path d="m17 8-5-5-5 5" />
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      </svg>
                      <span className="upload__label">Click to upload or drag and drop</span>
                      <span className="upload__hint">PDF, DOC or DOCX · Max. file size 5 MB</span>
                      <span className="upload__file" />
                    </label>
                  </div>
                  <div className="field form__full">
                    <label htmlFor="additional">
                      Additional information <span className="optional">(optional)</span>
                    </label>
                    <textarea id="additional" maxLength={1000} name="additional" placeholder="Add any additional information" />
                    <p className="field__error" id="additional-error">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" x2="12" y1="8" y2="12" />
                        <line x1="12" x2="12.01" y1="16" y2="16" />
                      </svg>
                      <span>[Error message]</span>
                    </p>
                  </div>
                </fieldset>
                <div className="form__consent">
                  <label className="check">
                    <input type="checkbox" name="privacy" required />
                    <span>
                      I acknowledge that I have read the <a href="/privacy-policy">Privacy Policy</a> and consent to processing my personal
                      information for evaluating my employment application and administering recruitment.
                    </span>
                  </label>
                  <label className="check">
                    <input type="checkbox" name="retention" />
                    <span>
                      I agree to the retention of my application for consideration for future vacancies in accordance with the Privacy
                      Policy.
                    </span>
                  </label>
                </div>
                <div className="form__full">
                  <button className="btn btn--primary" type="submit">
                    Submit your resume
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--band">
        <div className="band band--accent">
          <div className="split">
            <h2 className="section-title">Equal Opportunity</h2>
            <p className="lead-xl">
              FHRM is committed to fostering a professional, inclusive, and respectful workplace. We encourage applications from qualified
              individuals with diverse backgrounds, experiences, and perspectives.
            </p>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <FormSubmit />
      <SiteBehaviour />
    </>
  );
}
