import { ARTICLES } from "../../data";
import { notFound } from "next/navigation";
import InsightArticleClient from "./InsightArticleClient";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();
  const related = ARTICLES.filter((x) => x.slug !== slug).slice(0, 3);
  return <InsightArticleClient a={article} related={related} />;
}
