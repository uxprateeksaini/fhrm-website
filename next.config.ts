import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

// main.js is loaded as /js/main.js?v=<hash of its contents>: a new version gets a new address,
// so browsers may keep the file for a year
const MAIN_JS_VERSION = createHash("sha256").update(readFileSync("public/js/main.js")).digest("hex").slice(0, 10);

// Sent with every page and file
const SECURITY_HEADERS = [
  // No other site may show these pages inside a frame (clickjacking), nor change where links and forms go
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const cache = (value: string) => [{ key: "Cache-Control", value }];

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_MAIN_JS_VERSION: MAIN_JS_VERSION },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Files in public/: fonts and main.js never change at the same address; images might, so
      // browsers use them for a week and then check again in the background
      { source: "/fonts/:file*", headers: cache("public, max-age=31536000, immutable") },
      { source: "/js/:file*", headers: cache("public, max-age=31536000, immutable") },
      { source: "/images/:file*", headers: cache("public, max-age=604800, stale-while-revalidate=86400") },
    ];
  },
  // Browsers and crawlers still ask for /favicon.ico; the site's icon is a PNG/SVG
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/images/favicon-32.png" }];
  },
  cacheComponents: true,
  cacheLife: {
    // Site content from Firestore. Saving in the admin panel refreshes the server cache at once
    // (onContentWritten → /api/revalidate), but the App Hosting CDN in front of it isn't told, so
    // keep its copy of each page short: it rechecks with the server after a minute (revalidate).
    // stale is only the browser's client-side router cache; Next needs at least 5 minutes there
    // to keep the data in the static page shell (below that it warns "URL data outside of Suspense").
    content: { stale: 300, revalidate: 60, expire: 60 * 60 * 24 * 365 },
  },
  partialPrefetching: true,
  // The admin panel is organised by website page; old section links still work
  async redirects() {
    return [
      ['jobs', 'careers'],
      ['leaders', 'leadership'],
      ['gallery', 'people-culture'],
      ['milestones', 'about'],
      ['settings', 'contact'],
    ].map(([from, to]) => ({ source: `/admin/${from}`, destination: `/admin/${to}`, permanent: false }));
  },
  experimental: {
    // one 404 page for the site and /admin, which have separate root layouts
    globalNotFound: true,
  },
};

export default nextConfig;
