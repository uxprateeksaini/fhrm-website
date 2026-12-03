import type { ReactNode } from 'react';

// Shared stroke icon wrapper (Lucide-style, 24px grid)
export function Icon({ children, width = 1.75, name }: { children: ReactNode; width?: number; name?: string }) {
  return (
    <svg
      data-icon={name}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const ArrowRight = ({ width = 2 }: { width?: number }) => (
  <Icon width={width}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Icon>
);

export const ChevronDown = () => (
  <Icon>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

const shield = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path data-draw="" d="m9 12 2 2 4-4" />
  </>
);

export type NavItem = { href: string; title: string; desc: string; short?: string; icon: ReactNode; iconName: string };

export const COMPANY: NavItem[] = [
  {
    href: '/about',
    title: 'About Us',
    desc: 'Who we are and how we work',
    iconName: 'building',
    icon: (
      <>
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
        <path d="M10 18h4" />
      </>
    ),
  },
  {
    href: '/leadership',
    title: 'Leadership',
    desc: 'The people guiding FHRM',
    iconName: 'users',
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    href: '/technology-quality-compliance',
    title: 'Technology, Quality & Compliance',
    desc: 'How we keep work accurate and secure',
    iconName: 'shield',
    icon: shield,
  },
];

export const SERVICES: NavItem[] = [
  {
    href: '/front-end-revenue-cycle-services',
    title: 'Front-End Revenue Cycle Services',
    short: 'Front-End Revenue Cycle',
    desc: 'Patient information, insurance verification and authorization management.',
    iconName: 'calendar',
    icon: (
      <>
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
        <path data-draw="" d="m9 16 2 2 4-4" />
      </>
    ),
  },
  {
    href: '/mid-revenue-cycle-services',
    title: 'Mid-Revenue Cycle Services',
    short: 'Mid-Revenue Cycle',
    desc: 'Medical coding, charge capture, claims preparation and submission.',
    iconName: 'file-code',
    icon: (
      <>
        <path d="M10 12.5 8 15l2 2.5" />
        <path d="m14 12.5 2 2.5-2 2.5" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
      </>
    ),
  },
  {
    href: '/back-end-revenue-cycle-services',
    title: 'Back-End Revenue Cycle Services',
    short: 'Back-End Revenue Cycle',
    desc: 'Payment posting, accounts receivable, denial management and reconciliation.',
    iconName: 'card',
    icon: (
      <>
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </>
    ),
  },
  {
    href: '/provider-credentialing-enrollment',
    title: 'Provider Credentialing & Enrollment',
    short: 'Credentialing & Enrollment',
    desc: 'Credentialing, payer enrollment, recredentialing and provider information management.',
    iconName: 'shield',
    icon: shield,
  },
];

// Mobile menu "Company" list (order as in the design)
export const MOBILE_LINKS = [
  { href: '/', title: 'Home' },
  { href: '/about', title: 'About Us' },
  { href: '/leadership', title: 'Leadership' },
  { href: '/technology-quality-compliance', title: 'Technology, Quality & Compliance' },
  { href: '/people-culture', title: 'Our People & Culture' },
  { href: '/careers', title: 'Careers' },
];
