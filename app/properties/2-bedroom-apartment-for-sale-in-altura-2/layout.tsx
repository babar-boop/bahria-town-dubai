import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bedroom Apartment for Sale in Altura 2 at Waada, Dubai South | BT Properties",
  description:
    "2 bedroom apartment for sale in Altura 2 at Waada, Dubai South. Up to 1,252 sq ft off-plan apartment in the second phase of Altura by BT Properties, handover Q1 2029. Price on request — confirm in writing before booking.",
  path: "/properties/2-bedroom-apartment-for-sale-in-altura-2",
  image: "/BT/altura 2/original (1).webp",
});

export default function TwoBedroomApartmentAltura2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

