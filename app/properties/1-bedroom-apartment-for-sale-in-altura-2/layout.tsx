import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "1 Bed Apartment in Altura 2 | Large Windows & Balconies",
  description:
    "Light-filled 1 bedroom apartment in Altura 2, Waada Dubai South - from 745 sq ft with large windows and a private balcony. Handover Q1 2029.",
  path: "/properties/1-bedroom-apartment-for-sale-in-altura-2",
  image: "/BT/altura 2/original (3).webp",
});

export default function OneBedroomApartmentAltura2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

