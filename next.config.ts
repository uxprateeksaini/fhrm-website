import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
