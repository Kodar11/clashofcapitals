import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  /**
   * Invite links: https://<site>/join/123456 shows public/join.html, which opens the app on that
   * game (or sends the visitor to the store). The app opens /privacy, /terms, /delete-account and
   * /contact by these exact paths, so those are real pages, never rewrites.
   */
  async rewrites() {
    return [
      { source: "/join", destination: "/join.html" },
      { source: "/join/:code", destination: "/join.html" },
    ];
  },

  async headers() {
    const json = [{ key: "Content-Type", value: "application/json" }];
    return [
      // App Links (Android) and Universal Links (iOS) verification files.
      { source: "/.well-known/assetlinks.json", headers: json },
      { source: "/.well-known/apple-app-site-association", headers: json },
      // AdMob authorised sellers. Must be plain text at the root of the developer website.
      { source: "/app-ads.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
      // Invite pages are personal: keep them out of search results.
      { source: "/join/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/join.html", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
