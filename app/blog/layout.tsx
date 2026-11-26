import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Waada Latest News & Launch Updates 2026-2027",
  description:
    "Stay up to date with Waada news, new launches, and project updates from BT Properties, Dubai. Read the latest announcements here.",
  path: "/blog",
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
