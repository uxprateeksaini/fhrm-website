import type { Metadata } from 'next';
import { SiteBehaviour } from '@/components/SiteBehaviour';

export const metadata: Metadata = {
  title: 'Privacy Policy – FHRM',
  description:
    'Fidelity Healthcare Receivables Management Pvt Ltd (FHRM, we, our or us) respects the privacy of individuals who visit www.fhrmpl.com, communicate with us…',
};

export default function PrivacyPolicyPage() {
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
            <h1 className="strip-hero__title">Privacy Policy</h1>
            <span className="tag policy__date">Effective date: 24 November, 2026</span>
            <p className="strip-hero__lead">
              Fidelity Healthcare Receivables Management Pvt Ltd (FHRM, we, our or us) respects the privacy of individuals who visit
              www.fhrmpl.com, communicate with us or submit employment applications.
            </p>
          </div>
        </div>
      </section>
      <section className="section container policy">
        <nav className="policy__toc" aria-label="On this page">
          <h2>On this page</h2>
          <ul>
            <li>
              <a href="#scope" className="is-active">
                1. Scope
              </a>
            </li>
            <li>
              <a href="#information-we-collect">2. Information We Collect</a>
            </li>
            <li>
              <a href="#how-we-use-personal-information">3. How We Use Personal Information</a>
            </li>
            <li>
              <a href="#cookies-and-website-analytics">4. Cookies and Website Analytics</a>
            </li>
            <li>
              <a href="#disclosure-of-personal-information">5. Disclosure of Personal Information</a>
            </li>
            <li>
              <a href="#employment-applications">6. Employment Applications</a>
            </li>
            <li>
              <a href="#data-retention">7. Data Retention</a>
            </li>
            <li>
              <a href="#information-security">8. Information Security</a>
            </li>
            <li>
              <a href="#international-data-transfers">9. International Data Transfers</a>
            </li>
            <li>
              <a href="#your-rights">10. Your Rights</a>
            </li>
            <li>
              <a href="#third-party-websites">11. Third-Party Websites</a>
            </li>
            <li>
              <a href="#children-s-privacy">12. Children&apos;s Privacy</a>
            </li>
            <li>
              <a href="#changes-to-this-policy">13. Changes to This Policy</a>
            </li>
            <li>
              <a href="#contact-grievance-redressal">14. Contact & Grievance Redressal</a>
            </li>
          </ul>
        </nav>
        <div className="policy__body">
          <section id="scope">
            <h2>1. Scope</h2>
            <p>
              This policy applies to website information, contact forms, employment applications and website-related communications. It does
              not govern healthcare information processed under contracted healthcare services, which is subject to separate contractual and
              regulatory requirements.
            </p>
          </section>
          <section id="information-we-collect">
            <h2>2. Information We Collect</h2>
            <p>
              Information provided by you: name, email, telephone, location, company or professional affiliation, enquiries and
              correspondence.
            </p>
            <p>
              Employment information: contact details, qualifications, employment history, experience, skills, resumes, position preferences
              and other voluntarily provided application information.
            </p>
            <p>
              Technical information: IP address, browser and device information, pages visited, usage information, cookies and similar
              technologies, where applicable.
            </p>
          </section>
          <section id="how-we-use-personal-information">
            <h2>3. How We Use Personal Information</h2>
            <p>
              We may process information to respond to enquiries, evaluate applications, communicate with candidates, maintain recruitment
              records, administer and improve the website, monitor security, prevent misuse and meet legal obligations. Processing is for
              specified purposes in accordance with applicable law.
            </p>
          </section>
          <section id="cookies-and-website-analytics">
            <h2>4. Cookies and Website Analytics</h2>
            <p>
              We may use cookies for functionality, security, preferences and analytics. Where applicable, we provide choices regarding
              non-essential cookies. Browser settings may also be used to manage cookies.
            </p>
          </section>
          <section id="disclosure-of-personal-information">
            <h2>5. Disclosure of Personal Information</h2>
            <p>
              Information may be disclosed to authorized personnel and service providers, including hosting, technology and recruitment
              providers and professional advisers, as necessary for the stated purposes. We may disclose information where required by law
              or lawful process. We do not sell personal information collected through the website.
            </p>
          </section>
          <section id="employment-applications">
            <h2>6. Employment Applications</h2>
            <p>
              Authorized HR personnel and hiring managers may review applications. Applications are retained as necessary for recruitment
              and legal obligations. Retention for future opportunities is subject to applicable requirements and recruitment retention
              practices. Submission does not guarantee employment or an interview.
            </p>
          </section>
          <section id="data-retention">
            <h2>7. Data Retention</h2>
            <p>
              We retain personal information only as long as reasonably necessary for the purposes for which it was collected, subject to
              applicable legal, regulatory and legitimate operational requirements. Information no longer required will be deleted,
              anonymized or otherwise handled in accordance with applicable requirements.
            </p>
          </section>
          <section id="information-security">
            <h2>8. Information Security</h2>
            <p>
              We take reasonable and appropriate measures designed to protect personal information against unauthorized access, disclosure,
              alteration, loss and misuse. No electronic transmission or storage method can be guaranteed completely secure.
            </p>
          </section>
          <section id="international-data-transfers">
            <h2>9. International Data Transfers</h2>
            <p>
              Where information is processed or stored outside India, such processing will be subject to applicable legal requirements and
              appropriate safeguards.
            </p>
          </section>
          <section id="your-rights">
            <h2>10. Your Rights</h2>
            <p>
              Subject to applicable law, individuals may have rights to obtain information about processing, request correction or updating,
              request erasure, withdraw consent where processing is based on consent, raise grievances and exercise other available data
              protection rights. Requests may be submitted using the contact details below.
            </p>
          </section>
          <section id="third-party-websites">
            <h2>11. Third-Party Websites</h2>
            <p>
              We are not responsible for the privacy practices or content of external websites. Visitors should review their policies
              separately.
            </p>
          </section>
          <section id="children-s-privacy">
            <h2>12. Children&apos;s Privacy</h2>
            <p>
              Our corporate website and recruitment services are not directed towards children. We do not knowingly collect children&apos;s
              personal information through the website.
            </p>
          </section>
          <section id="changes-to-this-policy">
            <h2>13. Changes to This Policy</h2>
            <p>
              We may update this policy to reflect changes in practices, functionality or law. The revised policy will be published with an
              updated effective date.
            </p>
          </section>
          <section id="contact-grievance-redressal" className="policy__contact">
            <h2>14. Contact & Grievance Redressal</h2>
            <p>
              Fidelity Healthcare Receivables Management Pvt Ltd
              <br />
              1005 Magnum Tower -1, Sector 58
              <br />
              Gurgaon, Haryana 122011, India
            </p>
            <p>
              Designated privacy / grievance contact: <span className="placeholder">[Name]</span>
            </p>
            <p>
              Email: <a href="mailto:privacy@fhrmpl.com">privacy@fhrmpl.com</a>
              <br />
              Telephone: <span className="placeholder">[Telephone]</span>
            </p>
          </section>
        </div>
      </section>
      {/* last, so it runs after this page has hydrated */}
      <SiteBehaviour />
    </>
  );
}
