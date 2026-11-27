import { cacheLife } from "next/cache";
import { ARTICLES, type Article } from "../data";
import blogFallback from "./blogFallback.json";
import {
  BLOG_API_KEY,
  BLOG_DETAIL_BASE,
  BLOG_LIST_URL,
  mapRawToBlogPost,
  type ApiBlogRaw,
  type BlogPost,
} from "./blogClientApi";

export type { ApiBlogRaw, BlogPost };

const BLOG_FETCH_HEADERS = {
  Accept: "application/json",
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
};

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
