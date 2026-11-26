import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us - Waada Properties for Sale in Dubai South",
  description:
    "Get in touch to book a viewing or request the price list for off-plan apartments, townhouses and villas in Waada, Dubai South. Our team is ready to help.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
