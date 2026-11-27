import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "1 BR Waada Altura - Hot Offer",
  description:
    "Hot offer on 1 BR at Waada Altura. Starting from AED 1,050,000 with 4% off, 10% down and 70/30 or 50/50 payment plans. Enquire today for details.",
  path: "/properties/waada-altura-1br-hot-offer",
  image: "/BT/Altura/original.webp",
});

export default function WaadaAltura1BrHotOfferLayout({ children }: { children: React.ReactNode }) {
  return children;
}
