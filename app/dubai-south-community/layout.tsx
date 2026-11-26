import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Property for Sale in Dubai South: Flats, Villas & Prices",
  description:
    "Flats, townhouses and villas for sale in Dubai South by BT Properties, from AED 460,000 at Waada, next to the new Al Maktoum Airport. Prices and payment plans.",
  path: "/dubai-south-community",
  image: "/images/community-hero.jpg",
});

export default function DubaiSouthCommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
