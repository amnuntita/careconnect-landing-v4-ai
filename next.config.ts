import type { NextConfig } from "next";

// OG cards read these files at runtime. Blog cards are generated on request,
// so Vercel must include them in every opengraph-image serverless trace.
const OG_CARD_ASSETS = [
  "./assets/fonts/IBMPlexSansThai-Bold.ttf",
  "./assets/og-logo.png",
  "./node_modules/@resvg/resvg-js/**/*",
  "./node_modules/@resvg/resvg-js-linux-x64-gnu/**/*",
  "./node_modules/@resvg/resvg-js-linux-x64-musl/**/*",
  "./node_modules/.pnpm/@resvg+resvg-js@*/node_modules/@resvg/resvg-js/**/*",
  "./node_modules/.pnpm/@resvg+resvg-js-linux-x64-gnu@*/**/*",
  "./node_modules/.pnpm/@resvg+resvg-js-linux-x64-musl@*/**/*",
];

const nextConfig: NextConfig = {
  // Dev only: lets a Cloudflare quick tunnel load the dev server for mobile preview.
  allowedDevOrigins: ["*.trycloudflare.com"],
  serverExternalPackages: ["@resvg/resvg-js"],
  outputFileTracingIncludes: {
    "/**/opengraph-image": OG_CARD_ASSETS,
    "/pricing/opengraph-image": OG_CARD_ASSETS,
    "/stroke-rehab-at-home/opengraph-image": OG_CARD_ASSETS,
    "/bedbound-rehab-at-home/opengraph-image": OG_CARD_ASSETS,
    "/elderly-rehab-at-home/opengraph-image": OG_CARD_ASSETS,
    "/post-surgery-rehab-at-home/opengraph-image": OG_CARD_ASSETS,
    "/parkinsons-rehab-at-home/opengraph-image": OG_CARD_ASSETS,
    "/cognitive-rehab-at-home/opengraph-image": OG_CARD_ASSETS,
    "/swallowing-therapy-at-home/opengraph-image": OG_CARD_ASSETS,
    "/tools/stroke-home-readiness/opengraph-image": OG_CARD_ASSETS,
    // Picomatch treats [slug] as a character class unless the brackets are escaped.
    "/blog/\\[slug\\]/opengraph-image": OG_CARD_ASSETS,
  },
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
