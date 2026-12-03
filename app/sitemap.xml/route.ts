import { connection } from "next/server";
import { SITE_LIVE_ORIGIN } from "../lib/contact";

const SUB_SITEMAPS = [
  "page-sitemap.xml",
  "project-sitemap.xml",
  "properties-sitemap.xml",
  "blog-sitemap.xml",
];

export async function GET() {
  await connection();
  const now = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SUB_SITEMAPS.map(
  (name) => `  <sitemap>
    <loc>${SITE_LIVE_ORIGIN}/sitemap/${name}</loc>
    <lastmod>${now}</lastmod>
  </sitemap>`,
).join("\n")}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
