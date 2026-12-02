import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Website Terms of Use – FHRM',
  description:
    'These terms govern access to and use of www.fhrmpl.com, the corporate website of Fidelity Healthcare Receivables Management Pvt Ltd (FHRM). By accessing…',
};

export default function TermsOfUsePage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-services-sm.webp" media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-services.webp" media="(min-width: 768px)" fetchPriority="high" />
      <section className="section section--hero strip-hero strip-hero--plain strip-hero--legal">
        <div
          className="strip-hero__bg"
          style={{ '--bg': "url('/images/hero-services.webp')", '--bg-sm': "url('/images/hero-services-sm.webp')" } as React.CSSProperties}
          role="presentation"
        />
        <div className="strip-hero__inner">
          <div className="strip-hero__text">
            <span className="eyebrow eyebrow--glass">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              Legal
            </span>
            <h1 className="strip-hero__title">Terms of Use</h1>
            <span className="tag policy__date">Effective date: 24 November, 2026</span>
            <p className="strip-hero__lead">
              These terms govern access to and use of www.fhrmpl.com, the corporate website of Fidelity Healthcare Receivables Management
              Pvt Ltd (FHRM). By accessing or using the website, you agree to these terms to the extent permitted by law.
            </p>
          </div>
        </div>
      </section>
      <section className="section container policy">
        <nav className="policy__toc" aria-label="On this page">
          <h2>On this page</h2>
          <ul>
            <li>
              <a href="#purpose-of-the-website" className="is-active">
                1. Purpose of the Website
              </a>
            </li>
            <li>
              <a href="#intellectual-property">2. Intellectual Property</a>
            </li>
            <li>
              <a href="#permitted-use">3. Permitted Use</a>
            </li>
            <li>
              <a href="#accuracy-of-information">4. Accuracy of Information</a>
            </li>
            <li>
              <a href="#employment-opportunities">5. Employment Opportunities</a>
            </li>
            <li>
              <a href="#third-party-links">6. Third-Party Links</a>
            </li>
            <li>
              <a href="#confidential-and-sensitive-information">7. Confidential and Sensitive Information</a>
            </li>
            <li>
              <a href="#limitation-of-liability">8. Limitation of Liability</a>
            </li>
            <li>
              <a href="#website-availability">9. Website Availability</a>
            </li>
            <li>
              <a href="#governing-law">10. Governing Law</a>
            </li>
            <li>
              <a href="#changes-to-these-terms">11. Changes to These Terms</a>
            </li>
            <li>
              <a href="#contact-information">12. Contact Information</a>
            </li>
          </ul>
        </nav>
        <div className="policy__body">
          <section id="purpose-of-the-website">
            <h2>1. Purpose of the Website</h2>
            <p>
              The website provides general corporate information about FHRM, its operations, capabilities, leadership, culture and
              employment opportunities. It does not constitute a commercial or employment offer or professional advice.
            </p>
          </section>
          <section id="intellectual-property">
            <h2>2. Intellectual Property</h2>
            <p>
              Unless otherwise indicated, website text, graphics, photographs, logos, designs and other materials are owned by or licensed
              to FHRM. Content may not be reproduced, modified, distributed or commercially exploited without authorization except as
              permitted by law. Third-party trademarks remain the property of their owners.
            </p>
          </section>
          <section id="permitted-use">
            <h2>3. Permitted Use</h2>
            <p>
              Visitors may use the website for lawful personal, professional and informational purposes. Users must not engage in unlawful
              or fraudulent activity, attempt unauthorized access, introduce harmful software, interfere with security or functionality,
              submit false or unauthorized information, or misuse intellectual property.
            </p>
          </section>
          <section id="accuracy-of-information">
            <h2>4. Accuracy of Information</h2>
            <p>
              FHRM makes reasonable efforts to ensure information is accurate and current. Content may be updated or removed without notice.
              We do not guarantee that all information is complete, current or error-free at all times.
            </p>
          </section>
          <section id="employment-opportunities">
            <h2>5. Employment Opportunities</h2>
            <p>
              Job listings are informational. Applications do not create an employment relationship or guarantee an interview, selection or
              offer. Decisions are subject to recruitment procedures, policies and legal requirements.
            </p>
          </section>
          <section id="third-party-links">
            <h2>6. Third-Party Links</h2>
            <p>
              External links are provided for information. FHRM does not control or accept responsibility for external website content,
              availability, security or privacy practices.
            </p>
          </section>
          <section id="confidential-and-sensitive-information">
            <h2>7. Confidential and Sensitive Information</h2>
            <p>
              Visitors must not submit patient information, medical records, financial account details or other confidential or sensitive
              information through general enquiry forms. Personal information will be handled in accordance with our Privacy Policy and
              applicable law.
            </p>
          </section>
          <section id="limitation-of-liability">
            <h2>8. Limitation of Liability</h2>
            <p>
              To the extent permitted by law, FHRM shall not be liable for losses arising solely from reliance on general website
              information, interruptions in availability or unauthorized third-party use. Nothing excludes or limits liability where
              prohibited by law.
            </p>
          </section>
          <section id="website-availability">
            <h2>9. Website Availability</h2>
            <p>
              FHRM may modify, suspend or discontinue any part of the website at any time. We do not guarantee uninterrupted access or
              continuous availability.
            </p>
          </section>
          <section id="governing-law">
            <h2>10. Governing Law</h2>
            <p>
              These terms are governed by applicable laws of India. Disputes shall be subject to the jurisdiction of competent courts in
              Gurgaon, Haryana India, subject to applicable law.
            </p>
          </section>
          <section id="changes-to-these-terms">
            <h2>11. Changes to These Terms</h2>
            <p>FHRM reserves the right to update these terms from time to time. Updated terms will be published on this page.</p>
          </section>
          <section id="contact-information" className="policy__contact">
            <h2>12. Contact Information</h2>
            <p>
              Fidelity Healthcare Receivables Management Pvt Ltd
              <br />
              1005 Magnum Tower -1, Sector 58
              <br />
              Gurgaon Haryana 122011 India
            </p>
            <p>
              Email: <a href="mailto:contact@fhrmpl.com">contact@fhrmpl.com</a>
            </p>
          </section>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
