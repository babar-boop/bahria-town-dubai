import type { Metadata } from "next";
import Link from "next/link";
import TypeListingClient, { type TypeConfig } from "../components/TypeListingClient";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Apartments for Sale in Dubai South: BT Properties Prices",
  description:
    "Apartments for sale in Dubai South by BT Properties: studio to 3 bed flats in Altura and Cascada at Waada, from AED 460,000. Prices and payment plans.",
  path: "/apartments",
  image: "/images/orig-altura-tower-2.jpg",
});

const config: TypeConfig = {
  type: "Apartment",
  plural: "Apartments",
  title: "Apartments for Sale",
  titleLine2: "in Dubai South by BT Properties",
  hero: "/images/orig-altura-tower-2.jpg",
  heroAlt: "Altura tower at Waada — Bahria Town Dubai",
  intro:
    "Explore apartments for sale in Waada by BT Properties, Dubai South. Studio to 3-bedroom units in Altura and Cascada with flexible payment plans.",
  askForPrice: true,
  investLinks: [
    { label: "Altura at Waada", href: "/project/altura" },
    { label: "Altura Phase 2", href: "/project/altura-2" },
    { label: "Cascada 1 at Waada", href: "/project/cascada" },
    { label: "Cascada 2 at Waada", href: "/project/cascada-2" },
    { label: "Rayhan 1 Townhouses", href: "/project/rayhan" },
    { label: "Raima Villas", href: "/project/raima" },
    { label: "Raiha Villas", href: "/project/raiha" },
    { label: "Waada Phase 2", href: "/project/waada-phase-2" },
  ],
  seoBlocks: [
    {
      heading: "Apartments for Sale in Waada Dubai South",
      paragraphs: [
        <>
          Apartments for sale in Waada Dubai South give first-time buyers, families and investors an
          accessible way into one of the city&apos;s emerging districts. Developed by{" "}
          <a
            href="/"
            className="font-semibold text-gold-dark underline decoration-gold/60 underline-offset-2 hover:text-gold"
          >
            BT Properties
          </a>{" "}
          (BT Holdings), Waada is a master-planned community in Dubai World Central, designed around
          green spaces, walkable streets and everyday convenience. With 71 apartments currently
          listed across several towers, there is a wide choice of layouts, from compact studios to
          spacious 3 bedroom homes.
        </>,
      ],
    },
    {
      heading: "Explore the Towers: Altura and Cascada",
      paragraphs: [
        "The apartment collection at Waada is spread across two main towers and their second phases.",
        "Altura and Altura 2 offer studios, 1 bedroom and 2 bedroom apartments. These towers suit first-time buyers, young professionals and investors who want a lower entry point. Many units feature floor-to-ceiling windows, smart-home features, and views over the community.",
        <>
          <Link
            href="/project/cascada"
            className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
          >
            Cascada 1
          </Link>{" "}
          and{" "}
          <Link
            href="/project/cascada-2"
            className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
          >
            Cascada 2
          </Link>{" "}
          offer 1, 2 and 3 bedroom apartments, with larger layouts and balconies. Views include pool, mosque and inner-court greenscape, and the bigger 3 bedroom units, some with a maid&apos;s room, are popular with families.
        </>,
      ],
    },
    {
      heading: "Apartment Types and Sizes",
      paragraphs: ["Waada apartments cover every stage of life:"],
      bullets: [
        "Studio: roughly 400 sq ft, ideal for singles and investors",
        "1 Bedroom: roughly 745 to 770 sq ft, a balance of space and value",
        "2 Bedrooms: roughly 1,090 to 1,275 sq ft, with maid's room options in selected units",
        "3 Bedrooms: roughly 1,525 to 2,060 sq ft, suited to families who need extra space",
      ],
      afterBullets: [
        "Listings include first-sale units direct from the developer's inventory as well as resale units from existing buyers, so you can choose between booking early and taking over a unit that is already in progress.",
      ],
    },
    {
      heading: "Flexible Payment Plans",
      paragraphs: [
        "Off-plan apartments in Waada come with structured payment plans, usually starting with a 10% down payment. Plans vary by project, with options such as 10/60/30 or 70/30, where a portion of the cost is paid after handover. Spreading payments over time makes ownership more manageable than paying the full amount upfront. Terms can change with each release, so always confirm the latest plan before you book.",
      ],
    },
    {
      heading: "Delivery Timeline",
      paragraphs: [
        <>
          <Link
            href="/project/waada"
            className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
          >
            Waada apartments
          </Link>{" "}
          are off-plan and currently under construction. Delivery dates listed for the towers fall between Q4 2028 and Q2 2029, depending on the project and phase. Confirm the exact handover date for the unit you are considering, as timelines can change.
        </>,
      ],
    },
    {
      heading: "Why Dubai South?",
      paragraphs: [
        "Dubai South (Dubai World Central) is a fast-developing district with strong highway access and a short drive to Al Maktoum International Airport and Expo City Dubai. As the area grows, many buyers see early-stage communities like Waada as a long-term opportunity. The mix of studios, 1, 2 and 3 bedroom units also makes it work for both end-users and investors.",
      ],
    },
    {
      heading: "Community Amenities",
      paragraphs: [
        "Waada is planned as a complete neighbourhood rather than a single building. Project amenities include:",
      ],
      bullets: [
        "Landscaped gardens and green spaces",
        "Indoor swimming pool",
        "Gymnasium",
        "CCTV security",
        "Retail, schools and healthcare within the wider master plan",
      ],
    },
    {
      heading: "Who Should Buy in Waada?",
      paragraphs: [],
      bullets: [
        "First-time buyers looking for a lower entry point with a post-handover payment plan",
        "Investors interested in studios and 1 bedroom units in a growing area",
        "Families who need larger 2 and 3 bedroom apartments in a planned community",
        "Resale buyers who prefer to take over a unit that is already in progress",
      ],
    },
    {
      heading: "Find the Right Apartment",
      paragraphs: [
        "Availability, payment terms and delivery dates change as new units are listed. Browse the listings, compare towers and layouts, and speak with a specialist to find the apartment that matches your needs and budget.",
      ],
    },
  ],
  faqs: [
    {
      q: "1. What types of apartments are available in Waada Dubai South?",
      a: "Waada offers studios, 1 bedroom, 2 bedroom and 3 bedroom apartments across the Altura and Cascada towers. Some 2 and 3 bedroom units include a maid's room.",
    },
    {
      q: "2. What is the difference between Altura and Cascada?",
      a: "Altura mainly offers studios, 1 bedroom and 2 bedroom apartments, which suit first-time buyers and investors. Cascada offers 1, 2 and 3 bedroom apartments with larger layouts, which suit families.",
    },
    {
      q: "3. How does the payment plan work?",
      a: "Most units require a 10% down payment, with the balance split during construction and after handover. Common structures include 10/60/30 and 70/30. Always confirm the current plan for the unit you choose.",
    },
    {
      q: "4. When will the apartments be delivered?",
      a: "Delivery dates range from Q4 2028 to Q2 2029, depending on the project and phase. Check the exact date for your unit before booking.",
    },
    {
      q: "5. Are resale apartments available in Waada?",
      a: "Yes. The listings include both first-sale units and resale units from existing buyers. Resale units let you take over an apartment that is already in the payment cycle.",
    },
  ],
};

export default function ApartmentsPage() {
  return <TypeListingClient config={config} />;
}
