import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // one 404 page for the site and /admin, which have separate root layouts
    globalNotFound: true,
  },
};

export default nextConfig;
