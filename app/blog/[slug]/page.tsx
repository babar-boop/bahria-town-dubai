import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogDetail, getBlogList } from "../../lib/blogApi";
import BlogArticleClient from "./BlogArticleClient";

export async function generateStaticParams() {
  const posts = await getBlogList();
  return posts.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getBlogDetail(slug);
  return {
    title: article?.metaTitle || (article ? `${article.title} | Bahria Town Dubai Blog` : "Blog Article | Bahria Town Dubai"),
    description: article?.metaDescription || article?.excerpt,
    keywords: article?.metaKeywords,
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [article, list] = await Promise.all([getBlogDetail(slug), getBlogList()]);
  if (!article) notFound();
  const related = list.filter((x) => x.slug !== slug).slice(0, 3);
  return <BlogArticleClient a={article} related={related} />;
}
