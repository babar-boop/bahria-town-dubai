import type { Metadata } from "next";
import { buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "2 Bed Apartment in Cascada | Floor-to-Ceiling Windows",
  description:
    "Freehold 2 bedroom apartment in Cascada, Waada Dubai South - 1,084-1,753 sq ft wrapped in floor-to-ceiling glass and light. Handover Q4 2028.",
  path: "/properties/2-bedroom-apartment-for-sale-in-cascada",
  image: "/BT/Cascada/original (5).webp",
});

export default function TwoBedroomApartmentCascadaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

