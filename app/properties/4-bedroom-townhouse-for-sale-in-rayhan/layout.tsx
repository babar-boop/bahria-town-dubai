import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "4 Bedroom Townhouse for Sale in Rayhan 1 at Waada, Dubai South | BT Properties",
  description:
    "4 bedroom townhouse for sale in Rayhan 1 at Waada, Dubai South. 2,934-2,943 sq ft off-plan end-of-cluster townhouse with a maid's room by BT Properties, handover Q4 2028. Price shared with the current price list on request — confirm in writing before booking.",
  path: "/properties/4-bedroom-townhouse-for-sale-in-rayhan",
  image: "/BT/rayhan/original (6).webp",
});

export default function FourBedroomTownhouseRayhanLayout({ children }: { children: React.ReactNode }) {
  return children;
}

