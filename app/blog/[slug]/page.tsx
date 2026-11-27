import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogDetail, getBlogList } from "../../lib/blogApi";
import { buildPageMetadata } from "../../lib/seo";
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
  const title =
    article?.metaTitle ||
    (article ? `${article.title} | Bahria Town Dubai Blog` : "Blog Article | Bahria Town Dubai");
  const description =
    article?.metaDescription ||
    article?.excerpt ||
    "Read the latest insights and updates about Bahria Town Dubai and Waada at Dubai South.";

  return {
    ...buildPageMetadata({
      title,
      description,
      path: `/blog/${slug}`,
      image: article?.image,
    }),
    keywords: article?.metaKeywords,
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [article, list] = await Promise.all([getBlogDetail(slug), getBlogList()]);
  if (!article) notFound();
  const related = list.filter((x) => x.slug !== slug).slice(0, 3);
  return <BlogArticleClient a={article} related={related} />;
}
