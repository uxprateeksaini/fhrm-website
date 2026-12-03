// Cookie notice, shown by main.js until the visitor picks an option (stored in localStorage).
// "Cookie Preferences" in the footer (data-cookie-open) opens it again.
export function CookieBanner() {
  return (
    <div className="cookie-banner" role="region" aria-label="Cookie notice">
      <p className="cookie-banner__text">
        We use cookies for website functionality, security and preferences. With your permission, we may also use analytics cookies to
        understand how our website is used. You can change your choice at any time from Cookie Preferences in the footer. Read more in our{' '}
        <a href="/privacy-policy#cookies-and-website-analytics">Privacy Policy</a>.
      </p>
      <div className="cookie-banner__actions">
        <button className="cookie-banner__btn cookie-banner__btn--primary" type="button" data-cookie="all">
          Accept all
        </button>
        <button className="cookie-banner__btn" type="button" data-cookie="essential">
          Essential only
        </button>
      </div>
    </div>
  );
}
