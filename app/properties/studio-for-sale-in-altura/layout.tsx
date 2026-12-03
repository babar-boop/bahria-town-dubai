import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Studio Apartment in Altura | Private Terrace & Balcony",
  description:
    "Compact, cleverly planned studio in Altura, Waada Dubai South - 400-442 sq ft with your own private terrace and balcony. Off-plan, ready Q1 2029.",
  path: "/properties/studio-for-sale-in-altura",
  image: "/BT/Altura/original (3).webp",
});

export default function StudioForSaleInAlturaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

