import { ARTICLES, PROPERTY_DETAILS } from "../../data";
import { SITE_LIVE_ORIGIN } from "../../lib/contact";

type UrlEntry = {
  loc: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
};

const PAGE_ENTRIES: { path: string; changefreq: UrlEntry["changefreq"]; priority: string }[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/properties", changefreq: "weekly", priority: "0.9" },
  { path: "/apartments", changefreq: "weekly", priority: "0.9" },
  { path: "/villas", changefreq: "weekly", priority: "0.9" },
  { path: "/townhouses", changefreq: "weekly", priority: "0.9" },
  { path: "/why-invest", changefreq: "monthly", priority: "0.8" },
  { path: "/dubai-south-community", changefreq: "monthly", priority: "0.8" },
  { path: "/master-plan", changefreq: "monthly", priority: "0.8" },
  { path: "/prices", changefreq: "weekly", priority: "0.8" },
  { path: "/payment-plan", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms-and-conditions", changefreq: "yearly", priority: "0.3" },
];

const PROPERTY_ENTRIES: { path: string; changefreq: UrlEntry["changefreq"]; priority: string }[] = [
  { path: "/properties/waada-altura-1br-hot-offer", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/studio-for-sale-in-altura", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/2-bedroom-apartment-for-sale-in-altura", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/studio-apartment-for-sale-in-altura-2", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/1-bedroom-apartment-for-sale-in-altura-2", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/2-bedroom-apartment-for-sale-in-altura-2", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/1-bedroom-apartment-for-sale-in-cascada", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/2-bedroom-apartment-for-sale-in-cascada", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/3-bedroom-apartment-for-sale-in-cascada", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/1-bedroom-apartment-for-sale-in-cascada-2", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/2-bedroom-apartment-for-sale-in-cascada-2", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/3-bedroom-apartment-for-sale-in-cascada-2", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/3-bedroom-townhouse-for-sale-in-rayhan", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/4-bedroom-townhouse-for-sale-in-rayhan", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/4-bedroom-villa-for-sale-in-raima", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/4-bedroom-villa-for-sale-in-raiha", changefreq: "weekly", priority: "0.9" },
  { path: "/properties/6-bedroom-villa-for-sale-in-raiha", changefreq: "weekly", priority: "0.9" },
];

function buildUrlSet(entries: UrlEntry[]): string {
  const now = new Date().toISOString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;

  let entries: UrlEntry[] | null = null;

  if (file === "page-sitemap.xml") {
    entries = PAGE_ENTRIES.map((p) => ({
      loc: p.path === "/" ? SITE_LIVE_ORIGIN : `${SITE_LIVE_ORIGIN}${p.path}`,
      changefreq: p.changefreq,
      priority: p.priority,
    }));
  } else if (file === "project-sitemap.xml") {
    entries = Object.keys(PROPERTY_DETAILS).map((slug) => ({
      loc: `${SITE_LIVE_ORIGIN}/project/${slug}`,
      changefreq: "weekly",
      priority: "0.8",
    }));
  } else if (file === "properties-sitemap.xml") {
    entries = PROPERTY_ENTRIES.map((p) => ({
      loc: `${SITE_LIVE_ORIGIN}${p.path}`,
      changefreq: p.changefreq,
      priority: p.priority,
    }));
  } else if (file === "blog-sitemap.xml") {
    entries = ARTICLES.map((article) => ({
      loc: `${SITE_LIVE_ORIGIN}/blog/${article.slug}`,
      changefreq: "monthly",
      priority: "0.7",
    }));
  }

  if (!entries) {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(buildUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}

