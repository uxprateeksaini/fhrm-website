'use client';

import { useEffect } from 'react';

// Loads the static site's main.js once React has hydrated the page.
// (next/script can run it mid-hydration; main.js rewrites button labels,
// which then makes React throw the server HTML away.)
export function SiteBehaviour() {
  useEffect(() => {
    if (document.querySelector('script[data-site-behaviour]')) return; // Strict Mode runs effects twice
    const s = document.createElement('script');
    s.src = '/js/main.js';
    s.dataset.siteBehaviour = '';
    document.body.appendChild(s);
  }, []);
  return null;
}
