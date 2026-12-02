import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Application Received – FHRM Careers',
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
            Your application has been successfully submitted to our Human Resources team. We will review your profile and contact you if
            your qualifications and experience match our requirements.
          </p>
          <a className="btn btn--primary" href="/">
            Return to homepage
          </a>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
