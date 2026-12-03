import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "4 Bed Villa in Raiha | Villa-Only Enclave Living",
  description:
    "Freehold 4 bedroom villa in Raiha, Waada's villa-only enclave in Dubai South - from 3,638 sq ft of calm, green living. Handover Q4 2028.",
  path: "/properties/4-bedroom-villa-for-sale-in-raiha",
  image: "/BT/raiha villas/original (2).webp",
});

export default function FourBedroomVillaRaihaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

