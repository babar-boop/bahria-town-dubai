import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "3 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South | BT Properties",
  description:
    "3 bedroom apartment for sale in Cascada 2 at Waada, Dubai South. Up to 2,812 sq ft off-plan apartment in the second phase of Cascada by BT Properties, handover March 2029, with a 30% post-handover payment plan. Price on request — confirm in writing before booking.",
  path: "/properties/3-bedroom-apartment-for-sale-in-cascada-2",
  image: "/images/orig-cascada-exterior-1.jpg",
});

export default function ThreeBedroomApartmentCascada2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

