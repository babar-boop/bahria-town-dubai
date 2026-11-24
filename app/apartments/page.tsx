import TypeListingClient, { type TypeConfig } from "../components/TypeListingClient";

const config: TypeConfig = {
  type: "Apartment",
  plural: "Apartments",
  title: "Apartments for Sale in Waada",
  hero: "/images/orig-altura-tower-2.jpg",
  heroAlt: "Altura tower at Waada — Bahria Town Dubai",
  intro:
    "Studio to 3-bedroom apartments at Altura and Cascada in Waada, Dubai South — from AED 460,000, on the 70/30 payment plan with handover from Q4 2028.",
  seoBlocks: [
    {
      heading: "Apartments for sale in Bahria Town Dubai",
      paragraphs: [
        "Four apartments are on sale at Waada: a Studio at Altura (400–442 sq ft, from AED 460,000), a 1-bedroom (752 sq ft, from AED 847,000), a 2-bedroom (1,109 sq ft, from AED 1,220,000) and a 3-bedroom at Cascada (1,539 sq ft, from AED 1,655,000).",
      ],
    },
    {
      heading: "Two towers, one payment plan",
      paragraphs: [
        "Altura hands over in Q1 2029 and Cascada from Q4 2028 to Q1 2029. Every apartment is sold on the 70/30 plan: 10% on booking, 55% during construction, 5% on handover and 30% post-handover over two years. The 4% DLD fee is separate.",
      ],
    },
    {
      heading: "Apartment amenities",
      paragraphs: [
        "Altura residents get a family pool, kids' pool, play area, multi-use games area, landscaped lawn, lounge, gym and padel court. Cascada residents get an adult pool, kids' pool, play area, outdoor lounge, a lawn with cabanas, a fitness centre and a dancing fountain in the inner yard.",
      ],
    },
  ],
};

export default function ApartmentsPage() {
  return <TypeListingClient config={config} />;
}
