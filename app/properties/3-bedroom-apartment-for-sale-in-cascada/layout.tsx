import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "3 Bedroom Apartment for Sale in Cascada at Waada, Dubai South | BT Properties",
  description:
    "3 bedroom apartment for sale in Cascada at Waada, Dubai South. 1,534-2,812 sq ft off-plan apartment in a 16-floor tower by BT Properties, handover Q4 2028. Prices from AED 2,108,000 — confirm in writing before booking.",
  path: "/properties/3-bedroom-apartment-for-sale-in-cascada",
  image: "/BT/Cascada/original (13).webp",
});

export default function ThreeBedroomApartmentCascadaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

