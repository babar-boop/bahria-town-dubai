import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Studio Apartment in Altura 2 | Balconies & Open Views",
  description:
    "Smart off-plan studio in Altura 2, Waada Dubai South - open views, your own balcony and community amenities on your doorstep. Handover Q1 2029.",
  path: "/properties/studio-apartment-for-sale-in-altura-2",
  image: "/BT/altura 2/original (12).webp",
});

export default function StudioApartmentAltura2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

