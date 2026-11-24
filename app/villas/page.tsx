import TypeListingClient, { type TypeConfig } from "../components/TypeListingClient";

const config: TypeConfig = {
  type: "Villa",
  plural: "Villas",
  title: "Villas for Sale in Waada",
  hero: "/images/orig-raiha-villa-6br.jpg",
  heroAlt: "6 bedroom standalone villa at Raiha — Waada, Dubai South",
  intro:
    "Standalone and semi-detached villas in Waada, Dubai South — 4 and 6 bedrooms, from AED 3,900,000, on the 70/30 payment plan with handover in Q4 2028.",
  seoBlocks: [
    {
      heading: "Villas for sale in Bahria Town Dubai",
      paragraphs: [
        "Two villas are on sale at Waada by BT Properties: Raima, a 4-bedroom semi-detached villa of 3,606 sq ft from AED 3,900,000, and Raiha, a 6-bedroom standalone villa of 4,564 sq ft from AED 5,909,000. Both hand over in Q4 2028 and are sold on the 70/30 payment plan.",
      ],
    },
    {
      heading: "Golden Visa eligible",
      paragraphs: [
        "Both villas are priced above AED 2 million, so each one qualifies on its own for the UAE Golden Visa property route — 10-year renewable residency, subject to prevailing regulations.",
      ],
    },
    {
      heading: "Villa living at Waada",
      paragraphs: [
        "The villas sit in the Residential District of Dubai South, beside Expo City Dubai, with 12 community amenities planned — an international school, a hospital, a community mosque, retail centres, parks and linear parks, sports courts, and 150,000+ m² of green space.",
      ],
    },
  ],
};

export default function VillasPage() {
  return <TypeListingClient config={config} />;
}
