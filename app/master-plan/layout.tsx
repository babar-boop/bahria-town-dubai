import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Waada Master Plan by BT Properties: Dubai South Layout",
  description:
    "Waada master plan by BT Properties in Dubai South: apartments, townhouses and villas set around parks, a school, retail and the landmark tower. See the layout.",
  path: "/master-plan",
});

export default function MasterPlanLayout({ children }: { children: React.ReactNode }) {
  return children;
}
