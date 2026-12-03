import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "3 Bedroom Townhouse for Sale in Rayhan 1 at Waada, Dubai South | BT Properties",
  description:
    "3 bedroom townhouse for sale in Rayhan 1 at Waada, Dubai South. 2,731 sq ft off-plan townhouse with a maid's room by BT Properties, handover Q4 2028, launch price from AED 2,700,000. Current price on request — confirm in writing before booking.",
  path: "/properties/3-bedroom-townhouse-for-sale-in-rayhan",
  image: "/BT/rayhan/original (5).webp",
});

export default function ThreeBedroomTownhouseRayhanLayout({ children }: { children: React.ReactNode }) {
  return children;
}

