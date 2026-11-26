import type { MetadataRoute } from "next";
import { SITE_LIVE_ORIGIN } from "./lib/contact";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_LIVE_ORIGIN}/sitemap.xml`,
  };
}

