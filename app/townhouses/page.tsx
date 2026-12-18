import type { Metadata } from "next";
import Link from "next/link";
import TypeListingClient, { type TypeConfig } from "../components/TypeListingClient";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Townhouses for Sale in Dubai South: BT Properties Prices",
  description:
    "Townhouses for sale in Dubai South by BT Properties: 3 and 4 bed townhouses in Rayhan 1 at Waada, from AED 2,700,000. Prices and payment plans.",
  path: "/townhouses",
  image: "/images/orig-rayhan-th-3br.jpg",
});

const config: TypeConfig = {
  type: "Townhouse",
  plural: "Townhouses",
  title: "Townhouses for Sale",
  titleLine2: "in Dubai South by BT Properties",
  hero: "/images/orig-rayhan-th-3br.jpg",
  heroAlt: "3 bedroom townhouse at Rayhan 1 — Waada, Dubai South",
  intro:
    "Discover townhouses for sale in Waada by BT Properties, Dubai South. Spacious 3 and 4-bedroom homes in Rayhan 1 with private gardens and flexible payment plans.",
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
      heading: "Townhouses for Sale in Waada Dubai South",
      paragraphs: [
        "Family Townhouse Living in Dubai World Central",
        <>
          <Link
            href="/project/waada"
            className="font-semibold text-gold-dark underline decoration-gold/60 underline-offset-2 hover:text-gold"
          >
            Townhouses for sale in Waada
          </Link>{" "}
          Dubai South offer families a practical middle ground between
          an apartment and a villa. Developed by{" "}
          <a
            href="/"
            className="font-semibold text-gold-dark underline decoration-gold/60 underline-offset-2 hover:text-gold"
          >
            BT Properties
          </a>{" "}
          (BT Holdings), Waada is a master-planned community in Dubai World Central, built around
          green spaces, walkable streets and everyday convenience. The townhouse collection sits in
          Rayhan 1, with 3 and 4 bedroom homes designed for households that want more space, a
          private feel and a close-knit community.
        </>,
        "There are currently 8 townhouses listed, including both first-sale and resale units, so buyers can choose between booking early and taking over a unit that is already in progress.",
      ],
    },
    {
      heading: "About Rayhan 1",
      paragraphs: [
        "Rayhan 1 is the townhouse cluster within Waada, planned for families who value space without the scale of a standalone villa. Homes are off-plan and under construction, with delivery planned for Q4 2028. The cluster is built around parks and community spaces, and many listed units are described as single row, next to the pool, or close to the park.",
      ],
    },
    {
      heading: "3 Bedroom Townhouses",
      paragraphs: [
        "The 3 bedroom townhouse is the most common layout on the page. With a built-up area of about 2,726 sq ft on a plot of roughly 1,856 to 1,895 sq ft, it offers generous living and dining areas, comfortable bedrooms and a private outdoor space. It suits small to mid-sized families who want room to grow, a home office, or space for guests.",
      ],
    },
    {
      heading: "4 Bedroom Townhouses",
      paragraphs: [
        "For larger households, the 4 bedroom townhouse offers a built-up area of about 2,942 sq ft on a plot of around 2,600 sq ft. The extra bedroom and larger plot make it a strong choice for extended families, or for buyers who want a spare room for work, hobbies or visiting relatives.",
      ],
    },
    {
      heading: "Townhouse vs Villa: Which Is Right for You?",
      paragraphs: [],
      bullets: [
        "Townhouse: More accessible entry point, lower maintenance, and a stronger community feel. Ideal for families who want space without managing a large plot.",
        "Villa: Greater privacy, larger plots and more layout freedom. Ideal for buyers who want maximum space and a more standalone lifestyle.",
      ],
      afterBullets: [
        "If you are still deciding, compare floor plans for both and speak with a specialist about your priorities.",
      ],
    },
    {
      heading: "First Sale or Resale?",
      paragraphs: ["The listings include two routes into Rayhan 1:"],
      bullets: [
        "First sale: Buy directly from the developer's inventory, with the original payment schedule from the start.",
        "Resale: Take over a unit from an existing buyer who has already made some payments. Some resale units offer preferred positions such as single row, near the pool or close to the park.",
      ],
      afterBullets: [
        "Always check how much has already been paid on a resale unit, and what remains to be paid, before committing.",
      ],
    },
    {
      heading: "Flexible Payment Plan",
      paragraphs: [
        "Off-plan townhouses in Rayhan 1 come with a structured payment plan. The project is listed with a 10/60/30 plan, meaning a 10% down payment, 60% during construction and 30% after handover. Spreading payments over time makes ownership more manageable than paying in full upfront. Terms can change with each release, so confirm the latest plan for the unit you choose.",
      ],
    },
    {
      heading: "Delivery Timeline",
      paragraphs: [
        "Rayhan 1 townhouses are off-plan and currently under construction. Handover is planned for Q4 2028. As with any off-plan purchase, confirm the latest date with the sales team before you book, since timelines can change.",
      ],
    },
    {
      heading: "Why Dubai South?",
      paragraphs: [
        "Dubai South (Dubai World Central) is a fast-developing district with strong highway access and a short drive to Al Maktoum International Airport and Expo City Dubai. As the area grows, many buyers see early-stage communities like Waada as a long-term opportunity. Residents describe the community as quiet and peaceful, which suits families.",
      ],
    },
    {
      heading: "Community Amenities",
      paragraphs: [
        "Waada is planned as a complete neighbourhood rather than a single building. Amenities within the wider community include:",
      ],
      bullets: [
        "Parks and landscaped green spaces",
        "Swimming pool and community facilities",
        "Walking and cycling paths",
        "CCTV security",
        "Retail, schools and healthcare within the master plan",
      ],
    },
    {
      heading: "Who Should Buy a Townhouse in Waada?",
      paragraphs: [],
      bullets: [
        "Growing families who need 3 or 4 bedrooms and a private outdoor space",
        "Buyers moving up from apartments who want more space but not a full villa",
        "Investors looking at a new master community in a growing district",
        "Resale buyers who prefer a specific position in the cluster, such as single row or next to the pool",
      ],
    },
    {
      heading: "Find the Right Townhouse",
      paragraphs: [
        "Availability, payment terms and delivery dates change as new units are listed. Browse the listings, compare first-sale and resale options, and speak with a specialist to find the townhouse that matches your needs.",
      ],
    },
  ],
  faqs: [
    {
      q: "1. What types of townhouses are available in Waada Dubai South?",
      a: "Waada offers 3 and 4 bedroom townhouses in Rayhan 1. Units are available as first sale and resale.",
    },
    {
      q: "2. How big are the townhouses in Rayhan 1?",
      a: "The 3 bedroom townhouses have a built-up area of about 2,726 sq ft on plots of roughly 1,856 to 1,895 sq ft. The 4 bedroom townhouses are about 2,942 sq ft on plots of around 2,600 sq ft.",
    },
    {
      q: "3. How does the payment plan work?",
      a: "Rayhan 1 is listed with a 10/60/30 plan: 10% down payment, 60% during construction and 30% after handover. Confirm the current terms for your unit before booking.",
    },
    {
      q: "4. When will the townhouses be delivered?",
      a: "Handover for Rayhan 1 is planned for Q4 2028. Check the latest date with the sales team before you commit.",
    },
    {
      q: "5. What is the difference between a townhouse and a villa?",
      a: "A townhouse is usually part of a connected row, with a smaller plot and lower maintenance. A villa is generally larger and more private, often with a bigger plot. Townhouses are a more accessible way to get family space.",
    },
  ],
};

export default function TownhousesPage() {
  return <TypeListingClient config={config} />;
}
