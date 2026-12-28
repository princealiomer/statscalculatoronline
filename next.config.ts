import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), usb=(), bluetooth=()",
      },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
    ];
    if (process.env.NODE_ENV === "production") {
      securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      });
    }
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.statscalculatoronline.com" }],
        destination: "https://statscalculatoronline.com/:path*",
        permanent: true,
      },
    ];
  },
  /**
   * Long cache lives for rare-changing calculator content.
   * Prefer deploy-time freshness over short ISR revalidation (fewer durable writes).
   */
  cacheLife: {
    default: {
      stale: 60 * 60 * 24, // 1 day
      revalidate: 60 * 60 * 24 * 7, // 1 week
      expire: 60 * 60 * 24 * 30, // 30 days
    },
    max: {
      stale: 60 * 60 * 24 * 7,
      revalidate: 60 * 60 * 24 * 30,
      expire: 60 * 60 * 24 * 90,
    },
  },
  experimental: {
    optimizePackageImports: ["recharts", "katex", "jstat"],
  },
  /** Keep serverless/OG bundles from pulling local tooling into Vercel Functions Storage. */
  outputFileTracingExcludes: {
    "*": [
      "./.agents/**",
      "./.cursor/**",
      "./scripts/**",
      "./agent-transcripts/**",
      "./node_modules/@next/swc-*/**",
      "./node_modules/typescript/**",
      "./node_modules/eslint*/**",
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
