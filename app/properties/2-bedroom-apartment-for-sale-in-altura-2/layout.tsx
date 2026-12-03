import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bed Apartment in Altura 2 | Balconies & Open Views",
  description:
    "Generous 2 bedroom apartment in Altura 2, Waada Dubai South - up to 1,252 sq ft with balconies made for open views. Handover Q1 2029.",
  path: "/properties/2-bedroom-apartment-for-sale-in-altura-2",
  image: "/BT/altura 2/original (1).webp",
});

export default function TwoBedroomApartmentAltura2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

