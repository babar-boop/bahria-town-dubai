import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "1 Bedroom Apartment for Sale in Altura 2 at Waada, Dubai South | BT Properties",
  description:
    "1 bedroom apartment for sale in Altura 2 at Waada, Dubai South. From 745 sq ft off-plan apartment in the second phase of Altura by BT Properties, handover Q1 2029. Price on request — confirm in writing before booking.",
  path: "/properties/1-bedroom-apartment-for-sale-in-altura-2",
  image: "/BT/altura 2/original (3).webp",
});

export default function OneBedroomApartmentAltura2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

