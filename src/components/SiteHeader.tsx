'use client';

import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import { ArrowRight, ChevronDown, Icon, COMPANY, SERVICES, MOBILE_LINKS } from '@/lib/nav';

const BrandMark = () => (
  <span className="brand-mark" aria-hidden="true">
    <span />
    <span />
    <span />
    <span />
  </span>
);

export function SiteHeader({ email }: { email: string }) {
  const path = usePathname();
  const cur = (href: string) => (path === href ? ('page' as const) : undefined);
  const inCompany = COMPANY.some((l) => l.href === path);
  const inServices = path === '/services' || SERVICES.some((l) => l.href === path);
  const inCareers = path === '/careers' || path === '/application-confirmation';

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="topbar">
          <div className="topbar__inner">
            <a className="topbar__name" href="/">
              <BrandMark />
              <span className="topbar__name-text">Fidelity Healthcare Receivables Management Pvt Ltd</span>
            </a>
            <a className="topbar__mail" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>
        <div className="site-header__inner">
          <a className="site-header__logo" href="/" aria-label="FHRM home">
            <span className="sr-only">Fidelity Healthcare Receivables Management Pvt Ltd</span>
            <Logo />
          </a>
          <nav className="nav" aria-label="Main">
            <ul className="nav__list">
              <li className="nav__item">
                <a
                  className="nav__link"
                  href="/about"
                  aria-haspopup="true"
                  aria-expanded="false"
                  aria-controls="menu-company"
                  aria-current={inCompany ? 'page' : undefined}
                >
                  Company <ChevronDown />
                </a>
                <ul className="nav__menu nav__menu--company" id="menu-company">
                  {COMPANY.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} aria-current={cur(l.href)}>
                        <span className="nav__icon" aria-hidden="true">
                          <Icon name={l.iconName}>{l.icon}</Icon>
                        </span>
                        <span className="nav__text">
                          <span className="nav__title">{l.title}</span>
                          <span className="nav__desc">{l.desc}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav__item">
                <a
                  className="nav__link"
                  href="/services"
                  aria-haspopup="true"
                  aria-expanded="false"
                  aria-controls="menu-services"
                  aria-current={inServices ? 'page' : undefined}
                >
                  Our Services <ChevronDown />
                </a>
                <ul className="nav__menu nav__menu--wide" id="menu-services">
                  {SERVICES.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} aria-current={cur(l.href)}>
                        <span className="nav__icon" aria-hidden="true">
                          <Icon name={l.iconName}>{l.icon}</Icon>
                        </span>
                        <span className="nav__text">
                          <span className="nav__title">{l.title}</span>
                          <span className="nav__desc">{l.desc}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="nav__foot">
                    <a href="/services" aria-current={cur('/services')}>
                      <span className="nav__text">
                        <span className="nav__title">Services Overview</span>
                        <span className="nav__desc">See how our four service areas work together</span>
                      </span>
                      <span className="nav__go" aria-hidden="true">
                        <ArrowRight width={1.75} />
                      </span>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="/people-culture" aria-current={cur('/people-culture')}>
                  Our People &amp; Culture
                </a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="/careers" aria-current={inCareers ? 'page' : undefined}>
                  Careers
                </a>
              </li>
            </ul>
          </nav>
          <div className="site-header__actions">
            <a className="btn btn--primary btn--md site-header__cta" href="/contact">
              Contact us
            </a>
            <button className="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
              <Icon>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </Icon>
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">
        <div className="mobile-menu__head">
          <a href="/" aria-label="FHRM home">
            <img src="/images/logo.svg" alt="Fidelity Healthcare Receivables Management" width={131} height={34} />
          </a>
          <button className="menu-toggle mobile-menu__close" type="button" aria-label="Close menu">
            <Icon>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </Icon>
          </button>
        </div>
        <nav className="mobile-menu__body" aria-label="Mobile">
          <p className="mobile-menu__label">Company</p>
          <ul className="mobile-menu__list">
            {MOBILE_LINKS.map((l, i) => (
              <li key={l.href} style={{ '--i': i } as React.CSSProperties}>
                <a className="mobile-menu__link" href={l.href} aria-current={cur(l.href)}>
                  {path === l.href && <BrandMark />}
                  <span>{l.title}</span>
                  <ArrowRight />
                </a>
              </li>
            ))}
          </ul>
          <p className="mobile-menu__label">Our services</p>
          <ul className="mobile-menu__tiles">
            {SERVICES.map((l, i) => (
              <li key={l.href} style={{ '--i': MOBILE_LINKS.length + i } as React.CSSProperties}>
                <a className="mobile-menu__tile" href={l.href} aria-current={cur(l.href)}>
                  <span className="mobile-menu__icon" aria-hidden="true">
                    <Icon name={l.iconName}>{l.icon}</Icon>
                  </span>
                  <span>{l.short}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="mobile-menu__all" href="/services" style={{ '--i': MOBILE_LINKS.length + SERVICES.length } as React.CSSProperties}>
            Services overview <ArrowRight />
          </a>
        </nav>
        <div className="mobile-menu__foot">
          <p>Talk to our team</p>
          <a className="mobile-menu__mail" href={`mailto:${email}`}>
            {email}
          </a>
          <a className="btn btn--light" href="/contact">
            Contact us
          </a>
        </div>
      </div>
    </>
  );
}
