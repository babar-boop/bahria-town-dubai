import type { Metadata } from "next";
import { Inter, Inria_Serif, Kapakana, Playfair_Display, Poppins } from "next/font/google";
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
  title: "Bahria Town Dubai | BT Properties — A New Landmark Community in Dubai South",
  description:
    "A vibrant new community where life thrives amid modern infrastructure and lush green spaces. Invest in Bahria Town Dubai by BT Properties — apartments, townhouses and villas in Dubai South.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${inria.variable} ${kapakana.variable} ${playfair.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
