import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Invest in Dubai Real Estate: Tax-Free Property & Plans",
  description:
    "Why invest in Dubai real estate with BT Properties: tax-free ownership, flexible payment plans and off-plan homes in Dubai South. Benefits, prices and guide.",
  path: "/why-invest",
});

export default function InvestmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
