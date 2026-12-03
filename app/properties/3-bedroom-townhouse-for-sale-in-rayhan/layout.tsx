import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "3 Bed Townhouse in Rayhan 1 | Private Outdoor Space",
  description:
    "3 bedroom townhouse in Rayhan 1, Waada Dubai South - 2,731 sq ft with private outdoor space and a maid's room. Handover Q4 2028.",
  path: "/properties/3-bedroom-townhouse-for-sale-in-rayhan",
  image: "/BT/rayhan/original (5).webp",
});

export default function ThreeBedroomTownhouseRayhanLayout({ children }: { children: React.ReactNode }) {
  return children;
}

