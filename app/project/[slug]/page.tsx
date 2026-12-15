/* Server wrapper for the property detail page: static-params + 404 for
   unknown slugs, then the interactive client component. */
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FAQS, PROPERTY_DETAILS } from "../../data";
import FaqSchema from "../../components/FaqSchema";
import { ProjectProductSchema, ProjectRealEstateSchema } from "../../components/RealEstateSchema";
import SiteHeader from "../../components/SiteHeader";
import { buildPageMetadata } from "../../lib/seo";
import PropertyDetailClient from "./PropertyDetailClient";

const PROPERTY_SEO: Record<string, { title: string; description: string; h1?: string }> = {
  raiha: {
    title: "Raiha at Waada by BT Properties: Prices & Payment Plans",
    description:
      "Raiha Villas at Waada by BT Properties: 4 and 6 bed villas in Dubai South from AED 4,900,000, 70/30 plan, handover Q4 2028. Prices and floor plans.",
    h1: "Raiha Villas at Waada by BT Properties",
  },
  cascada: {
    title: "Cascada at Waada by BT Properties: Prices & Payment Plans",
    description:
      "Explore Cascada at Waada by BT Properties: 1, 2 and 3 bedroom apartments in Dubai South from AED 1,088,000, handover Q4 2028. Prices and floor plans.",
  },
  "cascada-2": {
    title: "Cascada 2 at Waada by BT Properties: Prices & Payment Plans",
    description:
      "Explore Cascada 2 at Waada by BT Properties: 1, 2 and 3 bedroom apartments in Dubai South with a 30% post-handover plan over 24 months and handover March 2029.",
  },
  rayhan: {
    title: "Rayhan 1 at Waada by BT Properties: Prices & Payment Plans",
    description:
      "Rayhan 1 at Waada by BT Properties: 3 and 4 bed townhouses in Dubai South from AED 2,700,000, 70/30 plan, handover Q4 2028. Prices and floor plans.",
    h1: "Rayhan 1 at Waada by BT Properties",
  },
  altura: {
    title: "Altura at Waada by BT Properties: Prices & Payment Plans",
    description:
      "Altura at Waada by BT Properties: studio, 1 and 2 bed apartments in Dubai South from AED 460,000. Prices, payment plans and floor plans, handover Q1 2029.",
    h1: "Altura at Waada by BT Properties",
  },
  "altura-2": {
    title: "Altura 2 by BT Properties at Waada Dubai South",
    description:
      "Explore Altura 2 by BT Properties at Waada Dubai South. Studio, 1 and 2 bedroom apartments from AED 899K, handover Q1 2029. Get floor plans and payment plan.",
  },
  raima: {
    title: "Raima at Waada by BT Properties: Prices & Payment Plans",
    description:
      "Raima at Waada by BT Properties: 4 bed semi-detached villas in Dubai South from AED 3,877,000, handover Q4 2028. Prices, payment plans and floor plans.",
    h1: "Raima at Waada by BT Properties",
  },
  waada: {
    title: "Waada by BT Properties Dubai South: Prices, 70/30 Plan",
    description:
      "Waada by BT Properties in Dubai South: studios, apartments, townhouses and villas from AED 500,000 with a 70/30 plan. Handover Q4 2028, prices and floor plans.",
    h1: "Waada by BT Properties in Dubai South",
  },
  "waada-phase-2": {
    title: "Waada Phase 2 by BT Properties Dubai South: Coming Soon",
    description:
      "Waada Phase 2 by BT Properties in Dubai South: new apartments, townhouses and villas coming soon. Register interest for prices, payment plans and launch dates.",
    h1: "Waada Phase 2 by BT Properties",
  },
};

export function generateStaticParams() {
  return Object.keys(PROPERTY_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = PROPERTY_DETAILS[slug];
  const seo = PROPERTY_SEO[slug];

  if (!seo) {
    return {
      alternates: {
        canonical: `/project/${slug}`,
      },
    };
  }

  return buildPageMetadata({
    title: seo.title,
    description: seo.description,
    path: `/project/${slug}`,
    image: p?.hero,
  });
}

function PropertyDetailFallback() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <SiteHeader homePrefix="/" light />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6">
        <div className="h-[420px] animate-pulse rounded-3xl bg-stone-100" />
      </div>
    </main>
  );
}

async function PropertyDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROPERTY_DETAILS[slug];
  if (!p) notFound();
  const seo = PROPERTY_SEO[slug];
  const h1 = seo?.h1;
  return (
    <>
      <FaqSchema faqs={p.faqs || FAQS} />
      <ProjectRealEstateSchema
        project={p}
        slug={slug}
        h1={h1}
        description={seo?.description || p.overview}
      />
      <ProjectProductSchema project={p} slug={slug} />
      <PropertyDetailClient p={p} h1={h1} />
    </>
  );
}

export default function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<PropertyDetailFallback />}>
      <PropertyDetailContent params={params} />
    </Suspense>
  );
}
