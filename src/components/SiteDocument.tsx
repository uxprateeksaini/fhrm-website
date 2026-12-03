import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { BackToTop } from './BackToTop';
import { CookieBanner } from './CookieBanner';
import { getCurrentYear, getSettings } from '@/lib/settings';
import '@/styles/main.scss';

export const siteMetadata: Metadata = {
  title: 'FHRM – Healthcare Outsourcing & Revenue Cycle Management',
  icons: {
    icon: [
      { url: '/images/favicon.svg', type: 'image/svg+xml' },
      { url: '/images/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/images/apple-touch-icon.png',
  },
};

// Hide main content until the scroll animations are set up (skipped for reduced motion).
// main.js removes the class; the timeout is a safety net if it never runs.
const ANIM_PENDING = `if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('anim-pending');
  setTimeout(function () { document.documentElement.classList.remove('anim-pending'); }, 2500);
}`;

// The public website's full HTML document: used by the (site) layout and the global 404 page.
export async function SiteDocument({ children }: { children: ReactNode }) {
  const [settings, year] = await Promise.all([getSettings(), getCurrentYear()]);
  return (
    // main.js and the inline script add classes to <html> before React hydrates
    <html lang="en" suppressHydrationWarning>
      {/* App Router root document (shared by the site layout and the global 404), so a plain <head> is correct */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-latin.woff2" crossOrigin="" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/ibm-plex-mono-500-latin.woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: ANIM_PENDING }} />
      </head>
      <body>
        <SiteHeader email={settings.email} />
        <main id="main">{children}</main>
        <SiteFooter settings={settings} year={year} />
        <BackToTop />
        <CookieBanner />
      </body>
    </html>
  );
}
