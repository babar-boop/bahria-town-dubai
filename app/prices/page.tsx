import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import LeadForm from "../components/LeadForm";
import { CARD_PROJECT, PRICE_CARDS, getCardPriceLabel } from "../data";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Waada Prices by BT Properties: Price List & Payment Plans",
  description:
    "Waada prices by BT Properties in Dubai South: starting prices and sizes for apartments, townhouses and villas, from AED 460,000. Get the full price list.",
  path: "/prices",
});

function InternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
    >
      {children}
    </a>
  );
}

const PRICE_ROWS = PRICE_CARDS.map((card, idx) => ({
  unit: card.title,
  project: CARD_PROJECT[idx],
  size: card.size,
  price: getCardPriceLabel(card.title),
  handover: card.handover,
}));

export default function PricesPage() {
  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-masterplan.jpg"
            alt="Aerial masterplan of Waada — Bahria Town Dubai"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/45" />
        </div>

        <SiteHeader homePrefix="/" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          <h1 className="max-w-4xl font-display text-[clamp(2rem,1.25rem+2.8vw,3.5rem)] leading-[1.08] text-[#d4b07c] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            Waada Prices
            <span className="mt-1 block text-white">by BT Properties</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/90 sm:mt-5 sm:text-[18px]">
            Explore starting prices, unit sizes, and handover timelines across apartments,
            townhouses, and villas at Waada by BT Properties in Dubai South.{" "}
            <a
              href="#seo-content"
              className="font-semibold text-gold-light underline decoration-gold-light/70 underline-offset-4 transition hover:text-white"
            >
              See more
            </a>
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-ink shadow hover:bg-gold-light"
          >
            Get Latest Price List
          </a>
        </div>
      </header>

      {/* ============================ PRICE CHART ============================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="max-w-5xl text-[15.5px] leading-relaxed text-stone-600">
          BT Properties Dubai offers a wide residential mix in Waada, Dubai South, starting from
          compact studio apartments and extending up to spacious 6-bedroom standalone villas. Compare
          unit categories, indicative starting prices, sizes, and planned handovers below.
        </p>

        <h3
          id="price-list-table-heading"
          className="mt-10 font-display text-[24px] leading-snug text-gold-dark sm:text-[28px]"
        >
          Waada Residences Price Overview (Starting Prices &amp; Sizes):
        </h3>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="price-list-table-heading"
          className="waada-table-wrapper mt-5 rounded-2xl border border-stone-200 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-gold max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:shadow-none"
        >
          <table className="waada-responsive-table w-full border-separate border-spacing-0 text-[15px]">
            <caption className="sr-only">
              Bahria Town Dubai Waada starting prices and sizes by residence type
            </caption>
            <thead className="sticky top-0 z-10 bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
              <tr>
                <th scope="col" className="border-b border-stone-200 px-3.5 py-3.5 text-center md:px-6 md:py-4">
                  Residence Type
                </th>
                <th scope="col" className="border-b border-stone-200 px-3.5 py-3.5 text-center md:px-6 md:py-4">
                  Project
                </th>
                <th scope="col" className="border-b border-stone-200 px-3.5 py-3.5 text-center md:px-6 md:py-4">
                  Size
                </th>
                <th scope="col" className="border-b border-stone-200 px-3.5 py-3.5 text-center md:px-6 md:py-4">
                  Starting Price
                </th>
                <th scope="col" className="border-b border-stone-200 px-3.5 py-3.5 text-center md:px-6 md:py-4">
                  Handover
                </th>
              </tr>
            </thead>
            <tbody className="text-stone-700">
              {PRICE_ROWS.map((row, idx) => (
                <tr
                  key={row.unit}
                  className={idx % 2 === 0 ? "bg-cream/90" : "bg-white"}
                >
                  <th
                    scope="row"
                    className="border-b border-stone-200/80 px-3.5 py-3.5 text-center font-medium text-ink md:px-6 md:py-4"
                  >
                    {row.unit}
                  </th>
                  <td
                    data-label="Project"
                    className="border-b border-stone-200/80 px-3.5 py-3.5 text-center text-stone-600 md:px-6 md:py-4"
                  >
                    {row.project}
                  </td>
                  <td
                    data-label="Size"
                    className="border-b border-stone-200/80 px-3.5 py-3.5 text-center text-stone-600 md:px-6 md:py-4"
                  >
                    {row.size}
                  </td>
                  <td
                    data-label="Starting Price"
                    className="border-b border-stone-200/80 px-3.5 py-3.5 text-center font-semibold text-gold-dark md:px-6 md:py-4"
                  >
                    {row.price}
                  </td>
                  <td
                    data-label="Handover"
                    className="border-b border-stone-200/80 px-3.5 py-3.5 text-center text-stone-600 md:px-6 md:py-4"
                  >
                    {row.handover}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[13px] text-stone-500">
          *Prices are indicative starting figures and vary by floor, view, plot position, and
          developer release. Contact our team to confirm current unit availability and official
          pricing.
        </p>

        <div className="mt-9 text-center">
          <a
            href="#contact"
            className="inline-block rounded-lg bg-gold px-9 py-3.5 text-[15px] font-semibold text-white shadow transition hover:bg-gold-dark"
          >
            Enquire Now!
          </a>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section id="seo-content" className="scroll-mt-6 mx-auto max-w-7xl border-t border-stone-200 px-4 py-14 sm:px-6">
        <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Bahria Town Dubai Price List
            </h2>
            <p className="mt-2">
              Looking for the latest Bahria Town Dubai price list?{" "}
              <InternalLink href="/project/waada">Waada by BT Properties</InternalLink> in Dubai
              South offers off-plan apartments{" "}
              townhouses, and{" "}
              villas with options that suit first-time
              buyers and experienced investors alike. This guide covers available property types,{" "}
              payment plans and handover
              timelines across the community&apos;s main projects.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Waada by BT Properties: Property Options
            </h2>
            <p className="mt-2">
              Waada is a master-planned
              community with homes for every budget, from compact studios to spacious family
              villas. Most projects are scheduled for handover in Q4 2028, with{" "}
              <InternalLink href="/project/altura-2">Altura Phase 2</InternalLink> following in Q1
              2029. The sections below break down the options by property type.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Apartments in Waada Dubai South
            </h2>
            <p className="mt-2">
              <InternalLink href="/apartments">Apartments in Waada Dubai South</InternalLink> are
              the most accessible way into the community.{" "}
              Altura offers studios, 1-bedroom,
              and 2-bedroom units, making it a popular choice for investors seeking a low entry
              point. Altura Phase 2 continues
              the concept with 1 and 2-bedroom layouts.{" "}
              Cascada a G+16 tower, offers 1,
              2, and 3-bedroom apartments with a landscaped courtyard and BT Eiffel Tower views.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Townhouses in Waada Dubai South
            </h2>
            <p className="mt-2">
              <InternalLink href="/townhouses">Townhouses in Waada Dubai South</InternalLink> are
              designed for families who want more space.{" "}
              <InternalLink href="/project/rayhan">Rayhan 1</InternalLink> offers 3 and 4-bedroom
              townhouses with private gardens or terraces, covered parking, and a gated, secure
              setting. Pricing varies with unit type, size, and position within the community.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Villas in Waada Dubai South
            </h2>
            <p className="mt-2">
              For buyers seeking maximum privacy,{" "}
              <InternalLink href="/villas">villas in Waada Dubai South</InternalLink> offer the
              most exclusive living.{" "}
              Raiha Villas features 4-bedroom
              semi-detached villas, each with a private garden.{" "}
              Raima Villas is also part of the{" "}
              master plan with details available
              on request.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Payment Plans
            </h2>
            <p className="mt-2">
              Most <InternalLink href="/project/waada">Waada projects</InternalLink> follow a 10/60/30{" "}
              <InternalLink href="/payment-plan">payment plan</InternalLink>: 10% at booking, 60%
              during construction, and 30% on handover. Some units may carry different structures,
              including post-handover options, so always confirm the plan for the specific unit you
              are interested in.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Why Invest in Waada Dubai South?
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-6 marker:text-gold">
              <li>
                <strong>Strategic location:</strong>{" "}
                Dubai South is close to
                Al Maktoum International Airport and Expo City Dubai.
              </li>
              <li>
                <strong>Freehold ownership:</strong> International buyers can purchase with full
                ownership.
              </li>
              <li>
                <strong>Variety:</strong> Studios,{" "}
                apartments{" "}
                townhouses and{" "}
                villas within one master-planned
                community.
              </li>
              <li>
                <strong>Green living:</strong> Parks, landscaped areas, and open spaces are central
                to the design.
              </li>
              <li>
                <strong>Trusted name:</strong>{" "}
                BT Properties is the UAE arm of{" "}
                Bahria Town a developer with decades of
                experience in Pakistan.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              How to Get the Latest Bahria Town Dubai Price List
            </h2>
            <p className="mt-2">
              Pricing can change with availability, unit type, and floor level. Whether you are
              interested in apartments {" "}
              villas or {" "}
              townhouses  in Waada Dubai South,{" "}
              contact our team  or register your
              interest through the form on this page. We will share the up-to-date price list,
              floor plans, and brochures to help you choose the right unit for your budget.
            </p>
          </div>
        </div>
      </section>

      {/* ============================ LEAD FORM =============================== */}
      <LeadForm />

      {/* =============================== FOOTER =============================== */}
      <SiteFooter />
    </main>
  );
}

