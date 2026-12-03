import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const notFoundMetadata: Metadata = {
  title: 'Page Not Found – FHRM',
  description:
    'The page you are looking for may have been moved, updated or is no longer available. Please return to our homepage or use the navigation menu to find the…',
};

export function NotFoundContent() {
  return (
    <>
      <section className="section section--hero container notice-404">
        <div className="notice-404__panel">
          <p className="notice-404__code" aria-hidden="true">
            4
            <span className="notice-404__mark">
              <i />
              <i />
              <i />
              <i />
            </span>
            4
          </p>
          <h1>Page Not Found</h1>
          <p>
            The page you are looking for may have been moved, updated or is no longer available. Please return to our homepage or use the
            navigation menu to find the information you are looking for.
          </p>
          <div className="btn-group">
            <a className="btn btn--primary" href="/">
              Return to homepage
            </a>
            <a className="btn btn--secondary" href="/contact">
              Contact us
            </a>
          </div>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
