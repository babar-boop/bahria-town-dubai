import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South | BT Properties",
  description:
    "2 bedroom apartment for sale in Cascada 2 at Waada, Dubai South. Off-plan apartment in the second phase of Cascada by BT Properties, handover March 2029, with a 30% post-handover payment plan. Size and price shared on request — confirm in writing before booking.",
  path: "/properties/2-bedroom-apartment-for-sale-in-cascada-2",
  image: "/images/orig-cascada-living.jpg",
});

export default function TwoBedroomApartmentCascada2Layout({ children }: { children: React.ReactNode }) {
  return children;
}

