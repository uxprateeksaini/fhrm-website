'use client';

import type { ReactNode } from 'react';
import { MantineProvider, createTheme, type MantineColorsTuple } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { ModalsProvider } from '@mantine/modals';
import { AuthProvider } from './auth';

// FHRM navy (#253575 at index 8) so the admin matches the brand
const navy: MantineColorsTuple = [
  '#eef1fb',
  '#dadff2',
  '#b9c3f0',
  '#94a3e3',
  '#7083d4',
  '#4f66c4',
  '#3a4e9e',
  '#2e4089',
  '#253575',
  '#1b2759',
];

const theme = createTheme({
  primaryColor: 'navy',
  primaryShade: 8,
  colors: { navy },
  fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
  defaultRadius: 'md',
});

export function AdminProviders({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      <ModalsProvider>
        <Notifications position="top-right" />
        <AuthProvider>{children}</AuthProvider>
      </ModalsProvider>
    </MantineProvider>
  );
}
