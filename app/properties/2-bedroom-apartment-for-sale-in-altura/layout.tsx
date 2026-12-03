import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bedroom Apartment for Sale in Altura at Waada, Dubai South | BT Properties",
  description:
    "2 bedroom apartment for sale in Altura at Waada, Dubai South. 1,130-1,277 sq ft off-plan apartment in a 35-storey tower by BT Properties, handover Q1 2029. Price on request — confirm in writing before booking.",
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

