import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Studio Apartment for Sale in Altura at Waada, Dubai South | BT Properties",
  description:
    "Studio apartment for sale in Altura at Waada, Dubai South. 400-442 sq ft off-plan apartment in a 35-storey tower by BT Properties, handover Q1 2029. Studios are sold out — check 1 and 2-bedroom apartments on request.",
  path: "/properties/studio-for-sale-in-altura",
  image: "/BT/Altura/original (3).webp",
});

export default function StudioForSaleInAlturaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

