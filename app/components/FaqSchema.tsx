export type FaqItem = { q: string; a: string };

/**
 * Renders a Schema.org FAQPage JSON-LD <script> directly into the initial SSR HTML
 * from the page's visible FAQ items. Returns null when no FAQs are rendered.
 */
export default function FaqSchema({ faqs }: { faqs: FaqItem[] }) {
  if (!faqs || faqs.length === 0) return null;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.trim(),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemaData).replace(/</g, "\\u003c"),
      }}
    />
  );
}

