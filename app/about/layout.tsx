import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Bahria Town Dubai — BT Properties, Dubai South",
  description:
    "Bahria Town is one of South Asia's leading developers. In Dubai, BT Properties brings its master-planning expertise to Dubai South with Waada — apartments, townhouses and villas.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
