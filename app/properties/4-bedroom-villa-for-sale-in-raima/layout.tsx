import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "4 Bed Villa in Raima | Private Garden - Terrace Living",
  description:
    "4 bedroom semi-detached villa in Raima, Waada Dubai South - 3,606 sq ft with your own private garden and terrace. Handover Q4 2028.",
  path: "/properties/4-bedroom-villa-for-sale-in-raima",
  image: "/BT/raima/1784016077_9297_raima-by-bt-properties-villas.jpg",
});

export default function FourBedroomRaimaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

