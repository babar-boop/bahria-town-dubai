import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "1 Bed Apartment in Cascada 2 | Post-Handover Plan",
  description:
    "1 bedroom apartment in Cascada 2, Waada Dubai South - from 760 sq ft with an easy post-handover payment plan. Handover March 2029.",
  path: "/properties/1-bedroom-apartment-for-sale-in-cascada-2",
  image: "/images/orig-cascada-exterior-2.jpg",
});

export default function OneBedroomApartmentCascada2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

