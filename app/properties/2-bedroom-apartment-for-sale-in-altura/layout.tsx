import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bed Apartment in Altura | 35-Storey Tower",
  description:
    "Spacious 2 bedroom home in Altura's striking 35-storey tower at Waada, Dubai South - 1,130-1,277 sq ft of bright, open living. Handover Q1 2029.",
  path: "/properties/2-bedroom-apartment-for-sale-in-altura",
  image: "/BT/Altura/original (9).webp",
});

export default function TwoBedroomApartmentAlturaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

