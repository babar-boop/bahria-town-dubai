import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Studio Apartment for Sale in Altura 2 at Waada, Dubai South | BT Properties",
  description:
    "Studio apartment for sale in Altura 2 at Waada, Dubai South. Off-plan studio in the second phase of Altura by BT Properties, handover Q1 2029. Studios are sold out — check 1 and 2-bedroom apartments on request.",
  path: "/properties/studio-apartment-for-sale-in-altura-2",
  image: "/BT/altura 2/original (12).webp",
});

export default function StudioApartmentAltura2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

