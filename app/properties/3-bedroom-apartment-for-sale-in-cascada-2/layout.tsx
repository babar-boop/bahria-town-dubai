import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "3 Bed Apartment in Cascada 2 | Post-Handover Plan",
  description:
    "3 bedroom apartment in Cascada 2, Waada Dubai South - up to 2,812 sq ft with an easy post-handover payment plan. Handover March 2029.",
  path: "/properties/3-bedroom-apartment-for-sale-in-cascada-2",
  image: "/images/orig-cascada-exterior-1.jpg",
});

export default function ThreeBedroomApartmentCascada2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

