import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "1 Bed Apartment in Cascada | Cascading Tower Design",
  description:
    "Freehold 1 bedroom apartment in Cascada's cascading tower at Waada, Dubai South - 760 sq ft of smart, easy living. Handover Q4 2028.",
  path: "/properties/1-bedroom-apartment-for-sale-in-cascada",
  image: "/BT/Cascada/original (1).webp",
});

export default function OneBedroomApartmentCascadaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

