import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "3 Bed Apartment in Cascada | Smart Home Technology",
  description:
    "Freehold 3 bedroom apartment in Cascada, Waada Dubai South - 1,534-2,812 sq ft with smart home technology built in. Handover Q4 2028.",
  path: "/properties/3-bedroom-apartment-for-sale-in-cascada",
  image: "/BT/Cascada/original (13).webp",
});

export default function ThreeBedroomApartmentCascadaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

