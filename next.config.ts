import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Two root layouts ((th) and (en)). Unmatched URLs use app/global-not-found.tsx
    // instead of a layout that cannot set lang, CSS and fonts for both.
    globalNotFound: true,
  },
  // Dev only: lets a Cloudflare quick tunnel load the dev server for mobile preview.
  allowedDevOrigins: ["*.trycloudflare.com"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
