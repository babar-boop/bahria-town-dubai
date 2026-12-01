import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Latest Launches in Dubai South | BT Properties New Projects",
  description:
    "See all new projects in Dubai South by BT Properties — Altura, Cascada, Rayhan 1, Raima, Raiha and Waada Phase 2 coming soon.",
  path: "/projects",
  image: "/images/orig-waada-aerial-masterplan.jpg",
});

export default function ProjectsPage() {
  return <ProjectsClient />;
}

