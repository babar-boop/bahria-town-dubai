import type { Metadata } from "next";
import { SITE_LIVE_ORIGIN } from "./contact";

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/orig-waada-aerial-masterplan.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = cleanPath === "/" ? SITE_LIVE_ORIGIN : `${SITE_LIVE_ORIGIN}${cleanPath}`;
  const ogImageUrl = `${SITE_LIVE_ORIGIN}${encodeURI(image.startsWith("/") ? image : `/${image}`)}`;

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: cleanPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Bahria Town Dubai",
      locale: "en_AE",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

