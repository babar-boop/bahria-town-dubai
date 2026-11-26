import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Properties for Sale by BT Properties: Prices & Payment Plans",
  description:
    "Properties for sale by BT Properties in Dubai South: apartments, townhouses and villas at Waada, Altura, Rayhan 1, Raima and Raiha. Prices and payment plans.",
  path: "/properties",
});

export default function PropertiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
