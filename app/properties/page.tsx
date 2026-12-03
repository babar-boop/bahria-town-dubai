/* Properties listing page (/properties) from Properties_Listing.pdf.
   Design follows the PDF: dark aerial hero, intro, sort/filter bar, one
   section per property type with the same sale-card style as the Community
   page, then Performance analytics, Delivery record and "What BT
   Properties builds" — all rebuilt with REAL Waada data (LISTING_ANALYTICS
   in data.ts, computed from the 8 verified residences). The PDF's DAMAC
   cards, its "2,650 results" and its DLD figures (624 sales, AED 679.5M,
   1,230 tracked units, 58% on-time) are Figma placeholders and are NOT
   published. */
"use client";

import { useState } from "react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FaqSchema from "../components/FaqSchema";
import { CollectionRealEstateSchema } from "../components/RealEstateSchema";
import LeadForm from "../components/LeadForm";
import { PRICE_CARDS, CARD_DETAIL_URL, PROJECT_DETAIL_URL, LISTING_ANALYTICS, getCardPriceLabel } from "../data";

type SortKey = "name" | "price-asc" | "price-desc" | "size";
type TypeFilter = "All" | "Apartment" | "Townhouse" | "Villa";

const SORT_LABELS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Name (A–Z)" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "size", label: "Size: small to large" },
];

const TYPE_FILTERS: { key: TypeFilter; label: string }[] = [
  { key: "All", label: "All properties" },
  { key: "Apartment", label: "Apartments" },
  { key: "Townhouse", label: "Townhouses" },
  { key: "Villa", label: "Villas" },
];

const SECTIONS: { type: "Apartment" | "Villa" | "Townhouse"; explore: string }[] = [
  { type: "Apartment", explore: "Explore apartments by BT Properties" },
  { type: "Villa", explore: "Explore villa by BT Properties" },
  { type: "Townhouse", explore: "Explore townhouses by BT Properties" },
];

function sortCards(cards: typeof PRICE_CARDS, sort: SortKey) {
  const arr = [...cards];
  if (sort === "name") arr.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "price-asc") arr.sort((a, b) => a.priceAed - b.priceAed);
  if (sort === "price-desc") arr.sort((a, b) => b.priceAed - a.priceAed);
  if (sort === "size") arr.sort((a, b) => a.sizeSqft - b.sizeSqft);
  return arr;
}

const MIX_COLORS = ["#1d4a38", "#3a3a3a", "#b9976b", "#e5d5b8", "#7c6b57", "#c9b18c"];

const PROPERTIES_FAQS = [
  {
    q: "1. What types of properties are available in BT Dubai?",
    a: "BT Dubai offers apartments, townhouses and villas in the Waada master community, Dubai South. Options range from studios to 3-bedroom apartments, 3- and 4-bedroom townhouses, and 4- and 6-bedroom villas.",
  },
  {
    q: "2. How can I get the latest price list?",
    a: "Prices and availability change with each launch. You can request the latest price list through the contact form on the page, and a broker will share current details with you.",
  },
  {
    q: "3. How does the 70/30 payment plan work?",
    a: "The plan includes a 10% booking payment, with 30% payable after handover over two years. This makes ownership more manageable by spreading the payments rather than requiring the full amount upfront.",
  },
  {
    q: "4. When will the properties be handed over?",
    a: "Handover for the active projects is scheduled between Q4 2028 and Q1 2029. Townhouses and villas are planned for Q4 2028, while apartments follow between Q4 2028 and Q1 2029.",
  },
  {
    q: "5. Is BT Dubai a good investment?",
    a: "Waada is a new off-plan launch in Dubai South, so there is no resale or rental history yet to measure returns against. Buyers often consider the post-handover payment plan and the area's growth, but you should review the details and consult a qualified adviser before investing.",
  },
];

export default function PropertiesListingPage() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("All");
  const [sort, setSort] = useState<SortKey>("name");
  const [showTable, setShowTable] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? [] : [idx]));
  };

  const indexedFaqs = PROPERTIES_FAQS.map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);

  const visibleCount =
    typeFilter === "All" ? PRICE_CARDS.length : PRICE_CARDS.filter((c) => c.type === typeFilter).length;
  const largestMix = LISTING_ANALYTICS.bedroomMix.reduce((a, b) => (b.pct > a.pct ? b : a));
  const mixStops = LISTING_ANALYTICS.bedroomMix
    .map((m, i) => {
      const start = LISTING_ANALYTICS.bedroomMix.slice(0, i).reduce((s, x) => s + x.pct, 0);
      return `${MIX_COLORS[i]} ${start}% ${start + m.pct}%`;
    })
    .join(", ");
  const sizeMarkerPct =
    ((LISTING_ANALYTICS.medianSizeSqft - LISTING_ANALYTICS.sizeMinSqft) /
      (LISTING_ANALYTICS.sizeMaxSqft - LISTING_ANALYTICS.sizeMinSqft)) *
    100;

  const pickType = (t: TypeFilter) => {
    setTypeFilter(t);
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="bg-white text-ink">
      <CollectionRealEstateSchema
        title="Properties for Sale by BT Properties: Prices & Payment Plans"
        description="Properties for sale by BT Properties in Dubai South: apartments, townhouses and villas at Waada, Altura, Rayhan 1, Raima and Raiha."
        path="/properties"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
        ]}
        items={PRICE_CARDS.map((c, idx) => ({
          name: `${c.title} — Waada, Dubai South`,
          path: CARD_DETAIL_URL[idx],
          propertyType: c.type,
          size: c.size,
          priceText: c.price,
          img: c.img,
        }))}
      />
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-masterplan.jpg"
            alt="Aerial view of the Waada master community — Bahria Town Dubai"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/50" />
        </div>

        <SiteHeader
          homePrefix="/"
          onProjectSelect={(key) => {
            if (key) window.location.href = PROJECT_DETAIL_URL[key];
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 sm:pt-20">
          <h1 className="max-w-4xl font-display text-[clamp(2rem,1.25rem+2.8vw,3.5rem)] leading-[1.08] text-[#d4b07c] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            Properties for Sale
            <span className="mt-1 block text-white">by BT Properties</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/90">
            A vibrant new community where life thrives amid modern infrastructure and lush green spaces.
            Invest in Bahria Town Dubai.{" "}
            <a
              href="#seo-content"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("seo-content")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-semibold text-gold-light underline decoration-gold-light/70 underline-offset-4 transition hover:text-white"
            >
              See more
            </a>
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-[15px] font-medium text-ink shadow hover:bg-gold-light"
          >
            Get in touch
          </a>
        </div>
      </header>

      {/* ================================ INTRO =============================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <h2 className="font-display text-[38px] sm:text-[46px]">
          Properties for <span className="text-gold">Sale in BT Dubai</span>
        </h2>
        <p className="mt-4 max-w-5xl text-[15.5px] leading-relaxed text-stone-600">
          BT Properties is the Dubai arm of Bahria Town, developing the Waada master community in Dubai
          South. Its projects include Altura, Cascada, Rayhan 1, Raima and Raiha — apartments, townhouses
          and villas with a 70/30 payment plan and handover from Q4 2028.
        </p>
      </section>

      {/* =========================== FILTER / SORT BAR ========================= */}
      <section id="listings" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-stone-500">
            <strong className="text-ink">{visibleCount} residences</strong> · updated November 2026
          </p>
          <label className="flex items-center gap-3 text-[14px] text-stone-500">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-[14px] font-medium text-ink outline-none focus:border-gold"
            >
              {SORT_LABELS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {TYPE_FILTERS.map((t) => {
            const count =
              t.key === "All" ? PRICE_CARDS.length : PRICE_CARDS.filter((c) => c.type === t.key).length;
            const active = typeFilter === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTypeFilter(t.key)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-5 py-2.5 text-[13.5px] font-medium transition ${active
                  ? "border-gold bg-gold text-white"
                  : "border-stone-300 bg-white text-stone-600 hover:border-gold hover:text-gold-dark"
                  }`}
              >
                {t.label} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================= LISTINGS BY TYPE =========================== */}
      {SECTIONS.filter((s) => typeFilter === "All" || typeFilter === s.type).map((s) => {
        const cards = sortCards(
          PRICE_CARDS.filter((c) => c.type === s.type),
          sort,
        );
        return (
          <section key={s.type} className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
            <h2 className="font-display text-[38px] sm:text-[46px]">
              {s.type === "Townhouse" ? "Townhouses" : s.type === "Villa" ? "Villa" : "Apartment"} for{" "}
              <span className="text-gold">Sale in BT Dubai</span>
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cards.map((c) => (
                <article key={c.title} className="group relative overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src={c.img}
                    alt={`${c.title} — Waada, Dubai South`}
                    width={1200}
                    height={920}
                    className="h-[460px] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#8a6d4b]/95 via-[#8a6d4b]/25 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">
                    Offplan Project
                  </span>
                  <span className="absolute right-4 top-4 rounded-md bg-white px-3 py-1.5 text-[12px] font-bold tracking-wide text-ink">
                    BT PROPERTIES
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                      Featured Developer
                    </p>
                    <p className="mt-1 font-display text-[26px] uppercase leading-tight">{c.title}</p>
                    <p className="mt-1 text-[13px] text-white/85">&bull; Waada, Dubai South</p>
                    <div className="mt-4 flex items-end justify-between border-t border-white/40 pt-4 text-[13px]">
                      <span>
                        <span className="block text-white/75">Plan</span>
                        <strong className="mt-0.5 block text-[16px]">70/30</strong>
                      </span>
                      <span>
                        <span className="block text-white/75">Handover</span>
                        <strong className="mt-0.5 block text-[16px]">{c.handover}</strong>
                      </span>
                      <span className="text-right">
                        <span className="block text-white/75">Price</span>
                        <strong className="mt-0.5 block text-[16px]">{getCardPriceLabel(c.title)}</strong>
                      </span>
                    </div>
                    <a
                      href={CARD_DETAIL_URL[PRICE_CARDS.indexOf(c)]}
                      className="mt-4 block rounded-lg bg-white py-3 text-center text-[14px] font-semibold text-gold-dark transition hover:bg-gold-light"
                    >
                      View Project
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10 text-center">
              <button
                onClick={() => pickType(s.type)}
                className="rounded-full border border-gold px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-dark shadow-sm transition hover:bg-gold hover:text-white"
              >
                {s.explore} &rarr;
              </button>
            </div>
          </section>
        );
      })}
      <p className="mx-auto max-w-7xl px-4 pt-10 text-[12.5px] text-stone-500 sm:px-6">
        Starting prices as listed in November 2026. Prices and availability change with each launch;
        confirm the latest with BT Properties.
      </p>

      {/* ===================== PERFORMANCE ANALYTICS ========================= */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <h2 className="font-display text-[38px] sm:text-[46px]">
          Performance <span className="text-gold">analytics</span>
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-stone-600">
          Every figure below is computed from the {LISTING_ANALYTICS.residences} Waada residences listed
          on this page (November 2026). Waada is a new off-plan launch — no DLD resale history exists for
          it yet.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" strokeLinecap="round" />
                </svg>
              ),
              label: "Residences listed",
              big: `${LISTING_ANALYTICS.residences}`,
              sub: `across ${LISTING_ANALYTICS.projects} projects · Phase 2 coming soon`,
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" strokeLinecap="round" />
                </svg>
              ),
              label: "Median starting price",
              big: `AED ${LISTING_ANALYTICS.medianPriceAed.toLocaleString("en-US")}`,
              sub: "median of the 8 starting prices, 2026",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <path d="M3 11l9-8 9 8M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
              label: "Median price per sq ft",
              big: `AED ${LISTING_ANALYTICS.medianPerSqftAed.toLocaleString("en-US")}`,
              sub: "median, 2026",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" strokeLinecap="round" />
                </svg>
              ),
              label: "Payment plan",
              big: "70/30",
              sub: "10% booking · 30% post-handover over 2 years",
            },
          ].map((t) => (
            <div key={t.label} className="rounded-2xl border border-stone-200 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a5835e] text-white">
                  {t.icon}
                </span>
                <p className="text-[13.5px] text-stone-500">{t.label}</p>
              </div>
              <p className="mt-5 font-display text-[34px] leading-none">{t.big}</p>
              <p className="mt-3 text-[13px] text-stone-500">{t.sub}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a5835e] text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <path d="M3 17l6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M15 7h6v6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className="text-[13.5px] text-stone-500">Price range</p>
            </div>
            <p className="mt-5 font-display text-[30px] leading-tight">
              AED {LISTING_ANALYTICS.priceMinAed.toLocaleString("en-US")} – AED{" "}
              {LISTING_ANALYTICS.priceMaxAed.toLocaleString("en-US")}
            </p>
            <p className="mt-3 text-[13px] text-stone-500">
              From a Studio at Altura to a 6-bedroom standalone villa at Raiha.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a5835e] text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
                </svg>
              </span>
              <p className="text-[13.5px] text-stone-500">Resale &amp; yield</p>
            </div>
            <p className="mt-5">
              <span className="inline-block rounded-full bg-sand px-4 py-1.5 text-[13px] font-semibold text-gold-dark">
                Not enough data
              </span>
            </p>
            <p className="mt-3 text-[13px] text-stone-500">
              No resale history exists yet — Waada is an off-plan launch.
            </p>
          </div>
        </div>
      </section>

      {/* ======================== DELIVERY RECORD =========================== */}
      <section className="mt-24 bg-stone-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[38px] sm:text-[46px]">
            Delivery <span className="text-gold">record</span>
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-stone-600">
            Original delivery promises compared with the latest or actual handover. All five active
            projects are scheduled between Q4 2028 and Q1 2029.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Completed projects", big: "0", sub: "all off-plan" },
              { label: "Active projects", big: "5", sub: "Phase 2 announcing soon" },
              { label: "Avg to current handover", big: "2.2 yrs", sub: "remaining across active projects" },
              { label: "Past current handover", big: "0", sub: "nothing overdue" },
            ].map((t) => (
              <div key={t.label} className="rounded-2xl border border-stone-200 bg-white p-6">
                <p className="text-[14px] text-stone-500">{t.label}</p>
                <p className="mt-3 font-display text-[36px] leading-none text-gold">{t.big}</p>
                <p className="mt-3 text-[13px] text-stone-500">{t.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-[22px] text-gold-dark">Scheduled handovers by year</h3>
                <p className="mt-1 flex items-center gap-2 text-[13px] text-stone-500">
                  <span className="inline-block h-3 w-3 rounded-sm bg-[#a5835e]" /> Scheduled handover
                </p>
              </div>
              <button
                onClick={() => setShowTable(!showTable)}
                className="min-h-[44px] cursor-pointer rounded-full border border-gold px-6 py-2.5 text-[13px] font-medium text-gold-dark hover:bg-gold hover:text-white"
              >
                {showTable ? "View as a chart" : "View as a table"}
              </button>
            </div>
            {showTable ? (
              <table className="mt-8 w-full text-left text-[14.5px]">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-500">
                    <th className="py-3 font-medium">Project</th>
                    <th className="py-3 font-medium">Handover</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { project: "Rayhan 1", handover: "Q4 2028" },
                    { project: "Raima", handover: "Q4 2028" },
                    { project: "Raiha", handover: "Q4 2028" },
                    { project: "Altura", handover: "Q1 2029" },
                    { project: "Cascada", handover: "Q4 2028 – Q1 2029" },
                  ].map((r) => (
                    <tr key={r.project} className="border-b border-stone-100 last:border-0">
                      <td className="py-3 font-semibold">{r.project}</td>
                      <td className="py-3 text-stone-600">{r.handover}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="mt-8 flex h-[240px] items-end justify-around gap-8 border-b border-stone-200 pb-0">
                {LISTING_ANALYTICS.handoversByYear.map((b) => (
                  <div key={b.year} className="flex h-full w-32 flex-col items-center justify-end">
                    <span className="mb-2 text-[14px] font-bold text-gold-dark">{b.count}</span>
                    <div
                      className="w-full rounded-t-lg bg-[#a5835e]"
                      style={{ height: `${(b.count / 4) * 190}px` }}
                      title={`${b.projects.join(", ")} — ${b.year}`}
                    />
                    <span className="mt-3 text-[14px] font-semibold">{b.year}</span>
                  </div>
                ))}
              </div>
            )}
            {!showTable && (
              <p className="mt-4 text-[13px] text-stone-500">
                2028: {LISTING_ANALYTICS.handoversByYear[0].projects.join(", ")} · 2029:{" "}
                {LISTING_ANALYTICS.handoversByYear[1].projects.join(", ")}.
              </p>
            )}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e8d9bd] bg-[#fdf6ec] p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold-dark">History</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-stone-600">
                Waada is a new launch — no completed handovers yet, so the historical side stays blank.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e8d9bd] bg-[#fdf6ec] p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold-dark">Future</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-stone-600">
                Active projects, grouped by their latest handover year. Phase 2 has no announced date yet
                and is not shown in the bars.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e8d9bd] bg-[#fdf6ec] p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold-dark">On-time</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-stone-600">
                <span className="font-display text-[26px] text-gold">0</span> projects past handover —
                nothing is overdue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHAT BT PROPERTIES BUILDS ====================== */}
      <section className="bg-bark py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[38px] sm:text-[46px]">
            What <span className="text-gold-light">BT Properties</span> builds
          </h2>
          <p className="mt-3 text-[15px] text-white/80">
            Bedroom mix across the {LISTING_ANALYTICS.residences} Waada residences listed.
          </p>
          <div className="mt-10 rounded-2xl bg-white p-6 text-ink sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-[280px_1fr]">
              <div className="relative mx-auto h-[240px] w-[240px]">
                <div
                  className="h-full w-full rounded-full"
                  style={{ background: `conic-gradient(${mixStops})` }}
                />
                <div className="absolute inset-[52px] flex flex-col items-center justify-center rounded-full bg-white text-center">
                  <span className="text-[13px] font-semibold">{largestMix.label}</span>
                  <span className="font-display text-[34px] leading-none text-[#1d4a38]">{largestMix.pct}%</span>
                  <span className="text-[12px] text-stone-500">of stock</span>
                </div>
              </div>
              <div className="space-y-2">
                {LISTING_ANALYTICS.bedroomMix.map((m, i) => (
                  <div
                    key={m.label}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-3 sm:gap-4 sm:px-4 ${m.label === largestMix.label ? "bg-cream" : ""
                      }`}
                  >
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: MIX_COLORS[i] }} />
                    <span className="w-12 shrink-0 text-[13px] font-semibold sm:w-16 sm:text-[14px]">{m.label}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
                      <span
                        className="block h-full rounded-full"
                        style={{ width: `${m.pct}%`, background: MIX_COLORS[i] }}
                      />
                    </span>
                    <span className="w-11 shrink-0 text-right text-[13px] font-bold sm:w-14 sm:text-[14px]">{m.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-2xl bg-white p-6 text-ink sm:p-8">
            <h3 className="text-[16px] font-bold">Typical unit size</h3>
            <p className="mt-1 text-[14px] text-stone-500">
              Most units are around{" "}
              <strong className="text-ink">{LISTING_ANALYTICS.medianSizeSqft.toLocaleString("en-US")} sqft</strong>{" "}
              (median). Sizes range from {LISTING_ANALYTICS.sizeMinSqft} to{" "}
              {LISTING_ANALYTICS.sizeMaxSqft.toLocaleString("en-US")} sqft.
            </p>
            <div className="relative mt-10 h-2 rounded-full bg-[#e5d5b8]">
              <span
                className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-[#1d4a38] shadow"
                style={{ left: `${sizeMarkerPct}%` }}
              />
              <span
                className="absolute -top-8 -translate-x-1/2 text-[13px] font-bold text-[#1d4a38]"
                style={{ left: `${sizeMarkerPct}%` }}
              >
                {LISTING_ANALYTICS.medianSizeSqft.toLocaleString("en-US")} sqft
              </span>
            </div>
            <div className="mt-3 flex justify-between text-[13px] font-semibold text-stone-500">
              <span>{LISTING_ANALYTICS.sizeMinSqft} sqft</span>
              <span>{LISTING_ANALYTICS.sizeMaxSqft.toLocaleString("en-US")} sqft</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section id="seo-content" className="scroll-mt-6 mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Properties for Sale in BT Dubai
            </h2>
            <p className="mt-1.5">
              Properties in BT Dubai offer a fresh way to own a home in one of the city&apos;s fastest-growing
              districts. Developed by BT Properties, the Dubai arm of Bahria Town, the Waada master community
              brings together apartments, townhouses and villas in a setting shaped by modern infrastructure and
              lush green spaces. Whether you are a first-time buyer, a growing family or an investor looking at
              off-plan opportunities in Dubai South, this page gives you a clear view of what is available today.
            </p>
            <p className="mt-2">
              There are currently 8 residences across 5 projects: Altura, Cascada, Rayhan 1, Raima and Raiha. The
              range runs from compact studio apartments to spacious six-bedroom standalone villas, so there is a
              home for almost every budget and lifestyle.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              About Waada Master Community
            </h2>
            <p className="mt-1.5">
              Waada is a master-planned community in Dubai South, designed around parks, walkable streets and
              everyday convenience. Instead of a single tower or cluster, it is planned as a complete
              neighbourhood where residential areas, green spaces and community facilities sit together. Waada is
              a new launch, with Phase 2 to be announced soon, so buyers entering now are joining at the very
              start of the community&apos;s story.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Apartments for Sale in BT Dubai
            </h2>
            <p className="mt-1.5">
              The apartment collections at Altura and Cascada suit professionals, couples and small families who
              want modern living at an accessible entry point.
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Studio: roughly 440-450 sq ft</li>
              <li>1 Bedroom: roughly 750-810 sq ft</li>
              <li>2 Bedrooms: roughly 1,150-1,300 sq ft, including a maid&apos;s room</li>
              <li>3 Bedrooms: roughly 1,700-1,950 sq ft, including a maid&apos;s room</li>
            </ul>
            <p className="mt-2">
              Handover for the apartments is scheduled between Q4 2028 and Q1 2029. Layouts focus on bright
              living areas, spacious bedrooms and practical storage.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Townhouses for Sale in BT Dubai
            </h2>
            <p className="mt-1.5">
              Rayhan 1 offers 3- and 4-bedroom townhouses for families who want more space and a sense of
              community without moving into a full villa. Handover is planned for Q4 2028. Townhouses are a
              popular middle option, with private outdoor space and room for a growing household.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Villas for Sale in BT Dubai
            </h2>
            <p className="mt-1.5">
              For buyers who want privacy and generous space, the villa collections at Raima and Raiha deliver.
              Raima offers 4-bedroom villas, while Raiha offers 6-bedroom villas. Both are scheduled for handover
              in Q4 2028. Villas in this community are designed with private gardens, large living spaces and
              parking, making them well suited to families who value room to grow.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              A Flexible 70/30 Payment Plan
            </h2>
            <p className="mt-1.5">
              One of the strongest features of off-plan properties in Dubai South is the payment structure. BT
              Properties offers a 70/30 plan, which includes a 10% booking payment and 30% payable after handover
              over two years. This spreads the cost of ownership and gives buyers more flexibility than a
              traditional upfront payment model. Always confirm the latest terms with the sales team, as plans
              and availability can change with each launch.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Amenities and Lifestyle
            </h2>
            <p className="mt-1.5">Homes in BT Dubai are planned with everyday comfort in mind. Residents can expect:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Modern kitchens and appliances</li>
              <li>Spacious bedrooms and bathrooms</li>
              <li>Private gardens</li>
              <li>Parking spaces</li>
              <li>24/7 security and maintenance services</li>
              <li>Serene parks and medical facilities within the community</li>
            </ul>
            <p className="mt-2">
              The aim is a balanced lifestyle where green space, safety and convenience are part of daily life.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Why Choose Dubai South?
            </h2>
            <p className="mt-1.5">
              Dubai South is a strategic, fast-developing area of the city, known for its growth and
              connectivity. Choosing a home here means being part of a district that is still taking shape, which
              many buyers see as an opportunity for long-term value. Waada&apos;s mix of unit types also means it
              works for end-users and investors alike.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Take the Next Step
            </h2>
            <p className="mt-1.5">
              Availability, handover dates and payment terms change as new launches are released, so it is best
              to speak with a specialist before deciding. Request the latest price list, download the brochure or
              book a viewing, and a broker will guide you through available units, payment plans and the booking
              process.
            </p>
          </div>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={PROPERTIES_FAQS} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-bark px-6 py-12 sm:px-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image src="/images/about-villa-front.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">FAQS</span>
                <h2 className="mt-5 font-display text-[38px] text-white sm:text-[46px]">Frequently asked questions</h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  Find answers to the most common questions about Bahria Town Dubai, including its
                  location, properties, amenities, investment potential, and payment plans.
                </p>
              </div>
            </div>
            <div className="mt-10 grid items-start gap-4 md:grid-cols-2">
              <div className="space-y-4">
                {faqCol1.map((f) => {
                  const isOpen = openFaqs.includes(f.idx);
                  return (
                    <button
                      type="button"
                      key={f.q}
                      onClick={() => toggleFaq(f.idx)}
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white"
                    >
                      <span className="pointer-events-none flex items-start justify-between gap-3">
                        <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">{f.q}</span>
                        <span className="shrink-0 text-[20px] leading-none text-gold-dark">{isOpen ? "−" : "+"}</span>
                      </span>
                      {isOpen && (
                        <span className="mt-3 block text-[13.5px] normal-case leading-relaxed tracking-normal text-stone-600">
                          {f.a}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-4">
                {faqCol2.map((f) => {
                  const isOpen = openFaqs.includes(f.idx);
                  return (
                    <button
                      type="button"
                      key={f.q}
                      onClick={() => toggleFaq(f.idx)}
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white"
                    >
                      <span className="pointer-events-none flex items-start justify-between gap-3">
                        <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">{f.q}</span>
                        <span className="shrink-0 text-[20px] leading-none text-gold-dark">{isOpen ? "−" : "+"}</span>
                      </span>
                      {isOpen && (
                        <span className="mt-3 block text-[13.5px] normal-case leading-relaxed tracking-normal text-stone-600">
                          {f.a}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-full border border-white/70 px-6 py-2.5 text-[14px] text-white hover:bg-white hover:text-bark"
            >
              Contact our Expert
            </a>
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
