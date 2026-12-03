import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bed Apartment in Cascada 2 | Gated Community & Security",
  description:
    "2 bedroom apartment in Cascada 2, Waada Dubai South - secure gated-community living with amenities steps from your door. Handover March 2029.",
  path: "/properties/2-bedroom-apartment-for-sale-in-cascada-2",
  image: "/images/orig-cascada-living.jpg",
});

export default function TwoBedroomApartmentCascada2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

