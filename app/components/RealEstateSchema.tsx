import { CONTACT_PHONE_DISPLAY, SITE_LIVE_ORIGIN } from "../lib/contact";
import type { PropertyListingConfig } from "./PropertyListingClient";

const AGENT_ID = `${SITE_LIVE_ORIGIN}/#organization`;

const DUBAI_SOUTH_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Waada, Dubai South",
  addressLocality: "Dubai South",
  addressRegion: "Dubai",
  addressCountry: "AE",
} as const;

const AGENT_NODE = {
  "@type": ["RealEstateAgent", "Organization"],
  "@id": AGENT_ID,
  name: "BT Properties Dubai",
  alternateName: "Bahria Town Dubai",
  url: `${SITE_LIVE_ORIGIN}/`,
  logo: `${SITE_LIVE_ORIGIN}/images/logo.svg`,
  telephone: CONTACT_PHONE_DISPLAY.replace(/\s+/g, ""),
  address: DUBAI_SOUTH_ADDRESS,
  areaServed: "Dubai South, UAE",
} as const;

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_LIVE_ORIGIN}${encodeURI(clean)}`;
}

function toCanonicalPageUrl(pathname: string): string {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  return clean === "/" ? `${SITE_LIVE_ORIGIN}/` : `${SITE_LIVE_ORIGIN}${clean}`;
}

const PRICE_MULTIPLIERS: Record<string, number> = {
  k: 1_000,
  thousand: 1_000,
  lac: 100_000,
  lacs: 100_000,
  lakh: 100_000,
  lakhs: 100_000,
  m: 1_000_000,
  million: 1_000_000,
  cr: 10_000_000,
  crore: 10_000_000,
  crores: 10_000_000,
};

/** Parses AED price strings (e.g. "From AED 500,000", "7,00,000", "7 lac", "1.5M") into whole numbers. */
function parseAedPrice(raw?: string): number | undefined {
  if (!raw) return undefined;
  const text = raw.trim();

  const scaledMatch = text.match(
    /(?:^|\b)(?:from\s+)?(?:aed\s*)?([\d,]+(?:\.\d+)?)\s*(lakhs?|lacs?|crores?|cr|million|thousand|k|m)\b/i,
  );
  if (scaledMatch) {
    const base = Number(scaledMatch[1].replace(/,/g, ""));
    const multiplier = PRICE_MULTIPLIERS[scaledMatch[2].toLowerCase()];
    const num = Math.round(base * multiplier);
    return Number.isFinite(num) && num > 0 ? num : undefined;
  }

  const aedMatch = text.match(/\bAED\s*([\d,]+(?:\.\d+)?)\b/i);
  if (aedMatch) {
    const num = Math.round(Number(aedMatch[1].replace(/,/g, "")));
    return Number.isFinite(num) && num > 0 ? num : undefined;
  }

  const plainMatch = text.match(/^(?:from\s+)?([\d,]+(?:\.\d+)?)$/i);
  if (plainMatch) {
    const num = Math.round(Number(plainMatch[1].replace(/,/g, "")));
    return Number.isFinite(num) && num > 0 ? num : undefined;
  }

  return undefined;
}

function parseRooms(raw?: string): number | undefined {
  if (!raw) return undefined;
  if (/^\s*studio\b/i.test(raw)) return 0;
  const match = raw.match(/\d+/);
  if (!match) return undefined;
  const num = Number(match[0]);
  return Number.isFinite(num) ? num : undefined;
}

function parseFloorSize(raw?: string) {
  if (!raw || /update\s*soon|shared\s*on\s*request/i.test(raw)) return undefined;
  const nums = Array.from(raw.matchAll(/[\d,]+/g))
    .map((m) => Number(m[0].replace(/,/g, "")))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (nums.length === 0) return undefined;
  if (nums.length === 1 || nums[0] === nums[1]) {
    return {
      "@type": "QuantitativeValue",
      value: nums[0],
      unitCode: "FTK",
      unitText: "sq ft",
    };
  }
  return {
    "@type": "QuantitativeValue",
    minValue: Math.min(nums[0], nums[1]),
    maxValue: Math.max(nums[0], nums[1]),
    unitCode: "FTK",
    unitText: "sq ft",
  };
}

function resolveResidenceType(propertyType?: string): string {
  const t = (propertyType || "").toLowerCase();
  if (t.includes("villa")) return "SingleFamilyResidence";
  if (t.includes("townhouse")) return "House";
  return "Apartment";
}

function buildBreadcrumbNode(id: string, items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toCanonicalPageUrl(item.path),
    })),
  };
}

export function RealEstateJsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** RealEstateListing + Residence + Offer + BreadcrumbList schema for individual listing pages. */
export function ListingRealEstateSchema({
  config,
  pathname,
  defaultAmenities,
}: {
  config: PropertyListingConfig;
  pathname: string;
  defaultAmenities: { name: string; icon: string }[];
}) {
  const pageUrl = toCanonicalPageUrl(pathname);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const listingId = `${pageUrl}#listing`;

  const propertyTypeVal = config.details.find((d) => d.label === "Property Type")?.value;
  const bedsVal = config.details.find((d) => d.label === "Bedrooms")?.value;
  const bathsVal = config.details.find((d) => d.label === "Bathrooms")?.value;
  const sizeVal = config.details.find((d) => d.label === "Size")?.value;

  const beds = parseRooms(bedsVal);
  const baths = parseRooms(bathsVal);
  const floorSize = parseFloorSize(sizeVal);
  const priceAed = parseAedPrice(config.priceText);
  const isSoldOut = /sold\s*out/i.test(config.priceText);
  const amenities = config.amenities ?? defaultAmenities;

  const categoryLabel = config.categoryLabel || "Apartments";
  const categoryHref = config.categoryHref || "/apartments";

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      AGENT_NODE,
      buildBreadcrumbNode(breadcrumbId, [
        { name: "Home", path: "/" },
        { name: "Properties", path: "/properties" },
        { name: categoryLabel, path: categoryHref },
        { name: config.breadcrumbLabel, path: pathname },
      ]),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: config.descHeading,
        description: config.descParagraphs[0],
        inLanguage: "en-AE",
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": listingId },
      },
      {
        "@type": "RealEstateListing",
        "@id": listingId,
        name: config.descHeading,
        description: config.descParagraphs[0],
        url: pageUrl,
        image: config.gallery.map((g) => toAbsoluteUrl(g.img)),
        provider: { "@id": AGENT_ID },
        offers: {
          "@type": "Offer",
          url: pageUrl,
          availability: isSoldOut ? "https://schema.org/SoldOut" : "https://schema.org/PreOrder",
          seller: { "@id": AGENT_ID },
          ...(priceAed !== undefined ? { price: priceAed, priceCurrency: "AED" } : {}),
        },
        about: {
          "@type": resolveResidenceType(propertyTypeVal || config.relatedType),
          name: config.descHeading,
          url: pageUrl,
          address: DUBAI_SOUTH_ADDRESS,
          ...(beds !== undefined ? { numberOfBedrooms: beds } : {}),
          ...(baths !== undefined ? { numberOfBathroomsTotal: baths } : {}),
          ...(floorSize ? { floorSize } : {}),
          ...(amenities.length > 0
            ? {
                amenityFeature: amenities.map((a) => ({
                  "@type": "LocationFeatureSpecification",
                  name: a.name,
                  value: true,
                })),
              }
            : {}),
        },
      },
    ],
  };

  return <RealEstateJsonLd data={data} />;
}

/** RealEstateListing + ApartmentComplex/Residence + AggregateOffer schema for /project/[slug] pages. */
export function ProjectRealEstateSchema({
  project,
  slug,
  h1,
  description,
}: {
  project: {
    name: string;
    type: string;
    from: string;
    hero: string;
    gallery: { img: string }[];
    floorPlans?: { name: string; size: string; price: string; href?: string }[];
    amenities?: { name: string }[];
  };
  slug: string;
  h1?: string;
  description: string;
}) {
  const path = `/project/${slug}`;
  const pageUrl = toCanonicalPageUrl(path);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const listingId = `${pageUrl}#listing`;
  const lowPrice = parseAedPrice(project.from);
  const residenceType = project.type.toLowerCase().includes("apartment")
    ? "ApartmentComplex"
    : "Residence";

  const linkedListings = (project.floorPlans || [])
    .filter((fp) => Boolean(fp.href))
    .map((fp) => ({
      "@type": "RealEstateListing",
      name: `${fp.name} — ${project.name}`,
      url: toCanonicalPageUrl(fp.href!),
    }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      AGENT_NODE,
      buildBreadcrumbNode(breadcrumbId, [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project.name, path },
      ]),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: h1 || project.name,
        description,
        inLanguage: "en-AE",
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": listingId },
      },
      {
        "@type": "RealEstateListing",
        "@id": listingId,
        name: h1 || project.name,
        description,
        url: pageUrl,
        image: [project.hero, ...project.gallery.map((g) => g.img)].map(toAbsoluteUrl),
        provider: { "@id": AGENT_ID },
        offers:
          lowPrice !== undefined
            ? {
                "@type": "AggregateOffer",
                lowPrice,
                priceCurrency: "AED",
                availability: "https://schema.org/PreOrder",
                url: pageUrl,
                seller: { "@id": AGENT_ID },
              }
            : {
                "@type": "Offer",
                availability: "https://schema.org/PreOrder",
                url: pageUrl,
                seller: { "@id": AGENT_ID },
              },
        about: {
          "@type": residenceType,
          name: project.name,
          url: pageUrl,
          address: DUBAI_SOUTH_ADDRESS,
          ...(project.amenities && project.amenities.length > 0
            ? {
                amenityFeature: project.amenities.map((a) => ({
                  "@type": "LocationFeatureSpecification",
                  name: a.name,
                  value: true,
                })),
              }
            : {}),
        },
        ...(linkedListings.length > 0 ? { hasPart: linkedListings } : {}),
      },
    ],
  };

  return <RealEstateJsonLd data={data} />;
}

/** CollectionPage + ItemList + BreadcrumbList schema for /apartments, /townhouses, /villas, /properties, /projects. */
export function CollectionRealEstateSchema({
  title,
  description,
  path,
  breadcrumbs,
  items,
}: {
  title: string;
  description: string;
  path: string;
  breadcrumbs: { name: string; path: string }[];
  items: {
    name: string;
    path: string;
    propertyType?: string;
    size?: string;
    priceText?: string;
    img?: string;
  }[];
}) {
  const pageUrl = toCanonicalPageUrl(path);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const listId = `${pageUrl}#itemlist`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      AGENT_NODE,
      buildBreadcrumbNode(breadcrumbId, breadcrumbs),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-AE",
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: title,
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => {
          const itemUrl = toCanonicalPageUrl(item.path);
          const priceAed = parseAedPrice(item.priceText);
          const floorSize = parseFloorSize(item.size);
          return {
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "RealEstateListing",
              name: item.name,
              url: itemUrl,
              ...(item.img ? { image: toAbsoluteUrl(item.img) } : {}),
              provider: { "@id": AGENT_ID },
              offers: {
                "@type": "Offer",
                url: itemUrl,
                availability: /sold\s*out/i.test(item.priceText || "")
                  ? "https://schema.org/SoldOut"
                  : "https://schema.org/PreOrder",
                seller: { "@id": AGENT_ID },
                ...(priceAed !== undefined ? { price: priceAed, priceCurrency: "AED" } : {}),
              },
              about: {
                "@type": resolveResidenceType(item.propertyType),
                name: item.name,
                address: DUBAI_SOUTH_ADDRESS,
                ...(floorSize ? { floorSize } : {}),
              },
            },
          };
        }),
      },
    ],
  };

  return <RealEstateJsonLd data={data} />;
}

/** Resolves a numeric AED price for Product offers, falling back to the UI price text when unpriced. */
function resolveProductOfferPrice(rawPrice?: string): number | string {
  const numeric = parseAedPrice(rawPrice);
  if (numeric !== undefined) return numeric;
  const trimmed = rawPrice?.trim();
  return trimmed || "Ask For Price";
}

/** Maps UI price/status labels to Schema.org ItemAvailability values. */
function resolveProductAvailability(rawPrice?: string, status?: string): string {
  return /sold\s*out/i.test(`${rawPrice || ""} ${status || ""}`)
    ? "https://schema.org/OutOfStock"
    : "https://schema.org/InStock";
}

/** Builds Product JSON-LD matching the BT Properties Dubai entity and AED offer format. */
function buildProductSchemaData({
  name,
  description,
  image,
  pathname,
  rawPrice,
  status,
  brandName = "BT Properties",
}: {
  name: string;
  description: string;
  image: string;
  pathname: string;
  rawPrice?: string;
  status?: string;
  brandName?: string;
}) {
  const pageUrl = toCanonicalPageUrl(pathname);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: toAbsoluteUrl(image),
    url: pageUrl,
    brand: {
      "@type": "Brand",
      name: brandName,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: resolveProductOfferPrice(rawPrice),
      availability: resolveProductAvailability(rawPrice, status),
      url: pageUrl,
      seller: {
        "@type": "Organization",
        name: "BT Properties Dubai",
        url: `${SITE_LIVE_ORIGIN}/`,
      },
    },
  };
}

/** Product JSON-LD schema for /project/[slug] pages, paired alongside ProjectRealEstateSchema. */
export function ProjectProductSchema({
  project,
  slug,
}: {
  project: {
    name: string;
    overview: string;
    hero: string;
    from: string;
    status: string;
  };
  slug: string;
}) {
  return (
    <RealEstateJsonLd
      data={buildProductSchemaData({
        name: project.name,
        description: project.overview,
        image: project.hero,
        pathname: `/project/${slug}`,
        rawPrice: project.from,
        status: project.status,
      })}
    />
  );
}

/** Product JSON-LD schema for individual unit listing detail pages, paired alongside ListingRealEstateSchema. */
export function ListingProductSchema({
  config,
  pathname,
}: {
  config: PropertyListingConfig;
  pathname: string;
}) {
  return (
    <RealEstateJsonLd
      data={buildProductSchemaData({
        name: config.descHeading,
        description: config.descParagraphs[0] || config.subtitle,
        image: config.gallery[0]?.img || "/images/orig-waada-aerial-towers.jpg",
        pathname,
        rawPrice: config.priceText,
      })}
    />
  );
}
