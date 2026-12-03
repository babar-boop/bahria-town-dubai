import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "6 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South | BT Properties",
  description:
    "6 bedroom villa for sale in Raiha Villas at Waada, Dubai South. Up to 5,053 sq ft off-plan standalone villa with a maid's room by BT Properties, handover Q4 2028. Price shared with the current price list on request — confirm in writing before booking.",
  path: "/properties/6-bedroom-villa-for-sale-in-raiha",
  image: "/BT/raiha villas/original (9).webp",
});

export default function SixBedroomVillaRaihaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

