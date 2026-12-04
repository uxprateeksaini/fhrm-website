import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Application Received – FHRM Careers',
  // Only reached after applying: keep it out of search results
  robots: { index: false, follow: false },
  description:
    'Your application has been successfully submitted to our Human Resources team. We will review your profile and contact you if your qualifications and…',
};

export default function ApplicationConfirmationPage() {
  return (
    <>
      <section className="section section--hero container confirm">
        <div className="confirm__card">
          <span className="confirm__mark" aria-hidden="true">
            <span>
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
          </span>
          <h1>Thank you for your interest in a career with FHRM.</h1>
          <p>
            Your application
            <span data-applied-role="" /> has been successfully submitted to our Human Resources team.
          </p>
          <ol className="apply-steps">
            <li>
              <span>01</span>Our Human Resources team reviews your profile.
            </li>
            <li>
              <span>02</span>If your experience matches a role, we contact you to arrange the next steps.
            </li>
            <li>
              <span>03</span>Questions in the meantime? Email <a href="mailto:hr@fhrmpl.com">hr@fhrmpl.com</a>
            </li>
          </ol>
          <div className="btn-group">
            <a className="btn btn--primary" href="/careers#openings">
              Back to openings
            </a>
            <a className="btn btn--secondary" href="/people-culture">
              Life at FHRM
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
