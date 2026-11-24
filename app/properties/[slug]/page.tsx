/* Server wrapper for the property detail page: static-params + 404 for
   unknown slugs, then the interactive client component. */
import { notFound } from "next/navigation";
import { PROPERTY_DETAILS } from "../../data";
import PropertyDetailClient from "./PropertyDetailClient";

export function generateStaticParams() {
  return Object.keys(PROPERTY_DETAILS).map((slug) => ({ slug }));
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROPERTY_DETAILS[slug];
  if (!p) notFound();
  return <PropertyDetailClient p={p} />;
}
