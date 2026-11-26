import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uae-offplan.com",
      },
      {
        protocol: "https",
        hostname: "admin.uae-offplan.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/community",
        destination: "/dubai-south-community",
        permanent: true,
      },
      {
        source: "/investment",
        destination: "/why-invest",
        permanent: true,
      },
      {
        source: "/insights/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/properties/:slug(waada|altura|altura-2|cascada|cascada-2|rayhan|raima|raiha|phase-2)",
        destination: "/project/:slug",
        permanent: true,
      },
      {
        source: "/property-detail",
        destination: "/properties/studio-for-sale",
        permanent: true,
      },
    ];
  },
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "192.168.1.8",
    "192.168.*.*",
    "10.*.*.*",
    "172.*.*.*",
  ],
  cacheComponents: true,
  partialPrefetching: true,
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
