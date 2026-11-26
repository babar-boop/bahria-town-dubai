import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us - Waada Properties for Sale in Dubai South",
  description:
    "Your real estate partner for Waada, Dubai South. Browse off-plan apartments, townhouses and villas by BT Properties with expert guidance and payment plans.",
  path: "/about",
  image: "/images/orig-waada-aerial-masterplan.jpg",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
