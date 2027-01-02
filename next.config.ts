import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets a Cloudflare quick tunnel load the dev server for mobile preview.
  allowedDevOrigins: ["*.trycloudflare.com"],
  images: {
    // Next 16 defaults to quality 75 only. Hero photos use 60, which stays
    // visually matched at slideshow display sizes and cuts served bytes.
    qualities: [60, 75],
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
