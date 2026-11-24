import TypeListingClient, { type TypeConfig } from "../components/TypeListingClient";

const config: TypeConfig = {
  type: "Townhouse",
  plural: "Townhouses",
  title: "Townhouses for Sale in Waada",
  hero: "/images/orig-rayhan-th-3br.jpg",
  heroAlt: "3 bedroom townhouse at Rayhan 1 — Waada, Dubai South",
  intro:
    "3 and 4-bedroom townhouses at Rayhan 1 in Waada, Dubai South — from AED 2,691,000, on the 70/30 payment plan with handover in Q4 2028.",
  seoBlocks: [
    {
      heading: "Townhouses for sale in Bahria Town Dubai",
      paragraphs: [
        "Two townhouses are on sale at Rayhan 1 in Waada: a 3-bedroom of 1,862 sq ft from AED 2,691,000 and a 4-bedroom of 2,605 sq ft from AED 3,063,000. Both hand over in Q4 2028 on the 70/30 payment plan.",
      ],
    },
    {
      heading: "Golden Visa eligible",
      paragraphs: [
        "Both townhouses are priced above AED 2 million, so each one qualifies on its own for the UAE Golden Visa property route — 10-year renewable residency, subject to prevailing regulations.",
      ],
    },
    {
      heading: "Townhouse living at Waada",
      paragraphs: [
        "Rayhan 1 sits in the Residential District of Dubai South, around 10 minutes from Al Maktoum International Airport and 15 minutes from Expo City Dubai, with parks and linear parks, walking and cycling paths, sports courts and 150,000+ m² of green space.",
      ],
    },
  ],
};

export default function TownhousesPage() {
  return <TypeListingClient config={config} />;
}
