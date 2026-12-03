import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "4 Bed Townhouse in Rayhan 1 | End-of-Cluster Privacy",
  description:
    "End-of-cluster 4 bedroom townhouse in Rayhan 1, Waada Dubai South - 2,934-2,943 sq ft, extra privacy, maid's room. Handover Q4 2028.",
  path: "/properties/4-bedroom-townhouse-for-sale-in-rayhan",
  image: "/BT/rayhan/original (6).webp",
});

export default function FourBedroomTownhouseRayhanLayout({ children }: { children: React.ReactNode }) {
  return children;
}

