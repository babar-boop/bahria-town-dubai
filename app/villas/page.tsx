import type { Metadata } from "next";
import Link from "next/link";
import TypeListingClient, { type TypeConfig } from "../components/TypeListingClient";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Villas for Sale in Dubai South: BT Properties Prices & Plans",
  description:
    "Villas for sale in Dubai South by BT Properties: 4 bed villas in Raima and 4 and 6 bed villas in Raiha at Waada, from AED 3,877,000. Prices and payment plans.",
  path: "/villas",
  image: "/images/orig-raiha-villa-6br.jpg",
});

const config: TypeConfig = {
  type: "Villa",
  plural: "Villas",
  title: "Villas for Sale",
  titleLine2: "in Dubai South by BT Properties",
  hero: "/images/orig-raiha-villa-6br.jpg",
  heroAlt: "6 bedroom standalone villa at Raiha — Waada, Dubai South",
  intro:
    "Explore villas for sale in Waada by BT Properties, Dubai South. Spacious 4-bedroom semi-detached villas in Raiha with private gardens and flexible payment plans.",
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
      heading: "Villas for Sale in Waada Dubai South",
      paragraphs: [
        <>
          Villas for sale in Waada Dubai South offer families and investors a chance to own a
          spacious home in one of the city&apos;s fastest-growing districts. Developed by{" "}
          <a
            href="/"
            className="font-semibold text-gold-dark underline decoration-gold/60 underline-offset-2 hover:text-gold"
          >
            BT Properties
          </a>{" "}
          (BT Holdings), Waada is a master-planned community in Dubai World Central, designed around
          green spaces, modern infrastructure and everyday convenience. Whether you want a family
          home with room to grow or an off-plan opportunity in an emerging area,{" "}
          <Link
            href="/project/waada"
            className="font-semibold text-gold-dark underline decoration-gold/60 underline-offset-2 hover:text-gold"
          >
            Waada villas
          </Link>{" "}
          are worth a close look.
        </>,
        "The villa collection is led by Raiha, a cluster of 4 bedroom semi-detached villas and 6 bedroom standalone villas set among landscaped surroundings.",
      ],
    },
    {
      heading: "Raiha Villas at Waada",
      paragraphs: [
        "Raiha is the villa-focused cluster of Waada, built for buyers who want space, privacy and a calmer pace of life without losing access to the city. Villas here are off-plan, with delivery planned for Q4 2028 and a 10% down payment structure that makes it easier to secure a unit early.",
        "Raiha villas are planned with:",
      ],
      bullets: [
        "Private gardens",
        "High ceilings and generous layouts",
        "Central A/C",
        "Maid's room in selected units",
        "Dedicated parking",
      ],
    },
    {
      heading: "4 Bedroom Semi-Detached Villas",
      paragraphs: [
        "The 4 bedroom semi-detached villa is the most popular choice in Raiha. With a built-up area of roughly 3,400 to 3,650 sq ft, it offers spacious living and dining areas, comfortable bedrooms and a layout that suits family life. Many units include a maid's room, and selected units are corner plots with extra outdoor space.",
        "Semi-detached villas share one wall with a neighbouring home. This gives you a full villa lifestyle with a more accessible entry point than a standalone home, and a friendly, community feel.",
      ],
    },
    {
      heading: "6 Bedroom Standalone Villas",
      paragraphs: [
        "For buyers who want maximum privacy and space, the 6 bedroom standalone villa is the premium option. With a built-up area of roughly 4,500 to 5,000 sq ft, these fully detached homes are suited to extended families, home offices and guests. Standalone villas offer greater privacy on all sides, larger layouts and a stronger sense of exclusivity. Select units also feature a maid's room, private garden and modern finishing.",
      ],
    },
    {
      heading: "Semi-Detached vs Standalone: Which One Fits You?",
      paragraphs: [],
      bullets: [
        "Semi-detached (4 bedrooms): A balanced choice for small and mid-sized families who want a villa at a more accessible entry point.",
        "Standalone (6 bedrooms): The better option for large families and luxury buyers who value privacy and space above all.",
      ],
      afterBullets: [
        "A property specialist can compare floor plans side by side to help you decide.",
      ],
    },
    {
      heading: "Location: Dubai South and Dubai World Central",
      paragraphs: [
        "Waada sits in Dubai South (Dubai World Central), a strategic district with strong highway access and proximity to Expo City Dubai and Al Maktoum International Airport. The area is developing quickly, which many buyers view as a long-term opportunity.",
        "Within the wider Waada master plan, residents can expect access to retail, wellness facilities, schools and healthcare, all in a walkable, nature-forward environment. This makes daily life more convenient, especially for families.",
      ],
    },
    {
      heading: "Community Amenities",
      paragraphs: [
        "Waada is planned as a complete neighbourhood rather than a single building. Project amenities include:",
      ],
      bullets: [
        "Landscaped gardens and parks",
        "Indoor swimming pool",
        "Gymnasium",
        "CCTV security",
        "24/7 maintenance and security services",
      ],
    },
    {
      heading: "Flexible Payment Plan",
      paragraphs: [
        "Off-plan villas in Waada come with a structured payment plan, typically 70% during construction and 30% after handover, with a 10% down payment. This spreads the cost of ownership over time instead of requiring the full amount upfront. Terms can change with each release, so confirm the latest plan with the sales team before you decide.",
      ],
    },
    {
      heading: "Is Waada Right for You?",
      paragraphs: ["Waada suits several types of buyers:"],
      bullets: [
        "Families looking for a spacious villa in a planned community",
        "First-time villa buyers who want an accessible entry into off-plan property",
        "Investors looking at a new master community in a growing district",
      ],
    },
    {
      heading: "Get the Latest Availability",
      paragraphs: [
        "Units, availability and payment terms change as new releases launch. Request the latest price list, ask for floor plans or book a viewing, and a broker will guide you through the available villas and the booking process.",
      ],
    },
  ],
  faqs: [
    {
      q: "1. What types of villas are available in Waada Dubai South?",
      a: "Waada offers 4 bedroom semi-detached villas and 6 bedroom standalone villas, mainly in the Raiha cluster. Many units include a maid's room and a private garden.",
    },
    {
      q: "2. What is the size of villas in Raiha?",
      a: "The 4 bedroom semi-detached villas are roughly 3,400 to 3,650 sq ft, while the 6 bedroom standalone villas are roughly 4,500 to 5,000 sq ft.",
    },
    {
      q: "3. When will the villas be delivered?",
      a: "Raiha villas are scheduled for delivery in Q4 2028. Confirm the latest date with the sales team, as timelines can change.",
    },
    {
      q: "4. How does the payment plan work?",
      a: "The plan is typically 70% during construction and 30% after handover, with a 10% down payment to secure a unit. Always confirm current terms before booking.",
    },
    {
      q: "5. Is Dubai South a good area to buy a villa?",
      a: "Dubai South is a fast-developing district with strong road access and proximity to Expo City Dubai and the airport. Waada is a new off-plan community, so there is no resale or rental history yet. Review the details and consult a qualified adviser before investing.",
    },
  ],
};

export default function VillasPage() {
  return <TypeListingClient config={config} />;
}
