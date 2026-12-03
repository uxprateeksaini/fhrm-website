import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  cacheLife: {
    // Site content from Firestore. Saving in the admin panel refreshes the server cache at once
    // (onContentWritten → /api/revalidate), but the App Hosting CDN in front of it isn't told, so
    // keep its copy of each page short: it rechecks with the server after a minute.
    content: { stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 365 },
  },
  partialPrefetching: true,
  experimental: {
    // one 404 page for the site and /admin, which have separate root layouts
    globalNotFound: true,
  },
};

export default nextConfig;
