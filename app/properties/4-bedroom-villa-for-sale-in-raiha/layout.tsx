import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "4 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South | BT Properties",
  description:
    "4 bedroom villa for sale in Raiha Villas at Waada, Dubai South. From 3,638 sq ft off-plan semi-detached villa by BT Properties, handover Q4 2028, project price from AED 4,900,000. Current price on request — confirm in writing before booking.",
  path: "/properties/4-bedroom-villa-for-sale-in-raiha",
  image: "/BT/raiha villas/original (2).webp",
});

export default function FourBedroomVillaRaihaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

