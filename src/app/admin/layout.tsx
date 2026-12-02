import type { Metadata } from 'next';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import { AdminProviders } from './_components/providers';
import { AdminShell } from './_components/shell';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/tiptap/styles.css';

// Separate root layout: none of the website's styles or scripts load here.
export const metadata: Metadata = {
  title: { default: 'FHRM Admin', template: '%s – FHRM Admin' },
  robots: { index: false, follow: false },
  icons: { icon: '/images/favicon.svg' },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <AdminProviders>
          <AdminShell>{children}</AdminShell>
        </AdminProviders>
      </body>
    </html>
  );
}
