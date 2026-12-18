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
        source: "/properties/:slug(waada|altura|altura-2|cascada|cascada-2|rayhan|raima|raiha|waada-phase-2)",
        destination: "/project/:slug",
        permanent: true,
      },
      {
        source: "/properties/4-bedroom-apartment-for-sale-in-raima",
        destination: "/properties/4-bedroom-villa-for-sale-in-raima",
        permanent: true,
      },
      {
        source: "/project/phase-2",
        destination: "/project/waada-phase-2",
        permanent: true,
      },
      {
        source: "/why-invest-in-dubai-bahria-town",
        destination: "/why-invest",
        permanent: true,
      },
      {
        source: "/apartments-for-sale-in-bharia-town",
        destination: "/apartments",
        permanent: true,
      },
      {
        source: "/townhouses-for-sale-in-bharia-town",
        destination: "/townhouses",
        permanent: true,
      },
      {
        source: "/villas-for-sale-in-bharia-town",
        destination: "/villas",
        permanent: true,
      },
      {
        source: "/property-detail",
        destination: "/properties/studio-for-sale",
        permanent: true,
      },
      {
        source: "/floor-plan",
        destination: "/",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/buy",
        destination: "/properties",
        permanent: true,
      },
      {
        source: "/studio-for-sale-in-bharia-town",
        destination: "/",
        permanent: true,
      },
      {
        source: "/register-now",
        destination: "/",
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
