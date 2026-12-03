import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bedroom Apartment for Sale in Cascada at Waada, Dubai South | BT Properties",
  description:
    "2 bedroom apartment for sale in Cascada at Waada, Dubai South. 1,084-1,753 sq ft off-plan apartment in a 16-floor tower by BT Properties, handover Q4 2028. Prices from AED 1,503,000 — confirm in writing before booking.",
  path: "/properties/2-bedroom-apartment-for-sale-in-cascada",
  image: "/BT/Cascada/original (5).webp",
});

export default function TwoBedroomApartmentCascadaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

