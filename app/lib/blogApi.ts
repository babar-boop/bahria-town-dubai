import { cacheLife } from "next/cache";
import { ARTICLES, type Article } from "../data";
import blogFallback from "./blogFallback.json";

const BLOG_API_KEY = "3064c564d11154da943a1fd968822b6c";
const BLOG_LIST_URL = `https://admin.uae-offplan.com/bahria-blog-api?X-API-KEY=${BLOG_API_KEY}`;
const BLOG_DETAIL_BASE = "https://admin.uae-offplan.com/bahria-blog-detail-api";
const BLOG_FETCH_HEADERS = {
  Accept: "application/json",
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
};

export type ApiBlogRaw = {
  page_title?: string;
  short_Content?: string;
  full_Content?: string;
  category?: string;
  cover_image?: string;
  meta_title?: string;
  meta_desc?: string;
  meta_keywords?: string;
  posted_date?: string;
  slug?: string;
  website?: string;
  faqs?: { id?: string; faq_title?: string; faq_description?: string }[];
};

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  imageAlt: string;
  fullHtml?: string;
  sections?: { heading: string; paragraphs: string[] }[];
  faqs?: { q: string; a: string }[];
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
};

function formatPostedDate(raw?: string): string {
  if (!raw) return "";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function mapRawToBlogPost(item: ApiBlogRaw): BlogPost {
  const title = (item.page_title || "").trim();
  const faqs = Array.isArray(item.faqs)
    ? item.faqs
        .filter((f) => f?.faq_title?.trim() && f?.faq_description?.trim())
        .map((f) => ({
          q: f.faq_title!.trim(),
          a: f.faq_description!.trim(),
        }))
    : [];
  return {
    slug: (item.slug || "").trim(),
    category: (item.category || "Real Estate").replace(/-/g, " "),
    title,
    excerpt: (item.short_Content || "").trim(),
    date: formatPostedDate(item.posted_date),
    image: item.cover_image || "/images/orig-waada-aerial-towers.jpg",
    imageAlt: title || "Bahria Town Dubai blog article",
    fullHtml: item.full_Content,
    faqs,
    metaTitle: item.meta_title?.trim() || title,
    metaDescription: item.meta_desc?.trim() || item.short_Content?.trim(),
    metaKeywords: item.meta_keywords?.trim(),
  };
}

function fallbackArticleToBlogPost(a: Article): BlogPost {
  return {
    slug: a.slug,
    category: a.category,
    title: a.title,
    excerpt: a.excerpt,
    date: a.date,
    image: a.image,
    imageAlt: a.imageAlt,
    sections: a.sections,
    metaTitle: `${a.title} | Bahria Town Dubai Blog`,
    metaDescription: a.excerpt,
  };
}

export async function getBlogList(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const res = await fetch(BLOG_LIST_URL, { headers: BLOG_FETCH_HEADERS });
    if (!res.ok) throw new Error(`Blog list API returned ${res.status}`);
    const data = (await res.json()) as { blogs?: ApiBlogRaw[] };
    const items = Array.isArray(data?.blogs) ? data.blogs : [];
    const mapped = items.filter((b) => b.slug && b.page_title).map(mapRawToBlogPost);
    if (mapped.length > 0) return mapped;
  } catch {
    // Fallback to snapshotted/static articles if remote API is unreachable or blocked by WAF
  }

  const fallbackItems = (blogFallback as { blogs?: ApiBlogRaw[] }).blogs ?? [];
  const mappedFallback = fallbackItems
    .filter((b) => b.slug && b.page_title)
    .map(mapRawToBlogPost);
  if (mappedFallback.length > 0) return mappedFallback;

  return ARTICLES.map(fallbackArticleToBlogPost);
}

export async function getBlogDetail(slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife("minutes");

  try {
    const res = await fetch(
      `${BLOG_DETAIL_BASE}/${encodeURIComponent(slug)}?X-API-KEY=${BLOG_API_KEY}`,
      { headers: BLOG_FETCH_HEADERS },
    );
    if (res.ok) {
      const data = (await res.json()) as { blogs?: ApiBlogRaw | ApiBlogRaw[] };
      const item = Array.isArray(data?.blogs) ? data.blogs[0] : data?.blogs;
      if (item && item.page_title) {
        return mapRawToBlogPost({ ...item, slug: item.slug || slug });
      }
    }
  } catch {
    // Fallback below
  }

  const fallbackMap = (blogFallback as { details?: Record<string, ApiBlogRaw> }).details ?? {};
  const fallbackItem =
    fallbackMap[slug] ??
    ((blogFallback as { blogs?: ApiBlogRaw[] }).blogs ?? []).find((b) => b.slug === slug);
  if (fallbackItem && fallbackItem.page_title) {
    return mapRawToBlogPost({ ...fallbackItem, slug: fallbackItem.slug || slug });
  }

  const staticMatch = ARTICLES.find((a) => a.slug === slug);
  return staticMatch ? fallbackArticleToBlogPost(staticMatch) : null;
}

export async function fetchLiveBlogListClient(): Promise<BlogPost[] | null> {
  try {
    const res = await fetch(BLOG_LIST_URL, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { blogs?: ApiBlogRaw[] };
    const items = Array.isArray(data?.blogs) ? data.blogs : [];
    const mapped = items.filter((b) => b.slug && b.page_title).map(mapRawToBlogPost);
    return mapped.length > 0 ? mapped : null;
  } catch {
    return null;
  }
}

export async function fetchLiveBlogDetailClient(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(
      `${BLOG_DETAIL_BASE}/${encodeURIComponent(slug)}?X-API-KEY=${BLOG_API_KEY}`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { blogs?: ApiBlogRaw | ApiBlogRaw[] };
    const item = Array.isArray(data?.blogs) ? data.blogs[0] : data?.blogs;
    if (item && item.page_title) {
      return mapRawToBlogPost({ ...item, slug: item.slug || slug });
    }
    return null;
  } catch {
    return null;
  }
}

