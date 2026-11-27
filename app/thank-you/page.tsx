import type { Metadata } from "next";
import { buildPageMetadata } from "../lib/seo";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Thank You | BT Properties Dubai",
    description:
      "Thank you for your interest in BT Properties Dubai. One of our property advisors will contact you shortly.",
    path: "/thank-you",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return <ThankYouClient />;
}

