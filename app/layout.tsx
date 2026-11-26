import type { Metadata } from "next";
import { Inter, Inria_Serif, Kapakana, Playfair_Display, Poppins } from "next/font/google";
import { SITE_LIVE_ORIGIN } from "./lib/contact";
import { buildPageMetadata } from "./lib/seo";
import MobileActionBar from "./components/MobileActionBar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const inria = Inria_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "700"],
});
const kapakana = Kapakana({ subsets: ["latin"], variable: "--font-script", weight: ["400"] });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_LIVE_ORIGIN),
  ...buildPageMetadata({
    title: "BT Properties Dubai: Off-Plan Projects, Apartments & Villas",
    description:
      "BT Properties Dubai: off-plan apartments, townhouses and villas in Dubai South with easy payment plans. Prices, floor plans and booking for buyers worldwide",
    path: "/",
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Bahria Town Dubai",
  url: "https://bahriatown-dubai.com/",
  logo: "https://bahriatown-dubai.com/images/logo.svg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${inria.variable} ${kapakana.variable} ${playfair.variable} ${poppins.variable} antialiased max-md:pb-[74px]`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <MobileActionBar />
      </body>
    </html>
  );
}
