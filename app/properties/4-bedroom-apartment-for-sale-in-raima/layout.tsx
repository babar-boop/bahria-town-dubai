import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "4 Bedroom Villa for Sale in Raima at Waada, Dubai South | BT Properties",
  description:
    "4 bedroom villa for sale in Raima at Waada, Dubai South. 3,606 sq ft semi-detached off-plan villa with a private garden and terrace by BT Properties, handover Q4 2028. Price on request — confirm in writing before booking.",
  path: "/properties/4-bedroom-apartment-for-sale-in-raima",
  image: "/BT/raima/1784016077_9297_raima-by-bt-properties-villas.jpg",
});

export default function FourBedroomRaimaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

