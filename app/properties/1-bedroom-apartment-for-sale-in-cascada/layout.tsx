import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "1 Bedroom Apartment for Sale in Cascada at Waada, Dubai South | BT Properties",
  description:
    "1 bedroom apartment for sale in Cascada at Waada, Dubai South. 760 sq ft off-plan apartment in a 16-floor tower by BT Properties, handover Q4 2028. Prices from AED 1,088,000 — confirm in writing before booking.",
  path: "/properties/1-bedroom-apartment-for-sale-in-cascada",
  image: "/BT/Cascada/original (1).webp",
});

export default function OneBedroomApartmentCascadaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

