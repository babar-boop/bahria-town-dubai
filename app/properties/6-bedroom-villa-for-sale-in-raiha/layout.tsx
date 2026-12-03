import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "6 Bed Villa in Raiha | Standalone, Maid Room",
  description:
    "Freehold 6 bedroom standalone villa in Raiha, Waada Dubai South - up to 5,053 sq ft with a maid's room. Handover Q4 2028.",
  path: "/properties/6-bedroom-villa-for-sale-in-raiha",
  image: "/BT/raiha villas/original (9).webp",
});

export default function SixBedroomVillaRaihaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

