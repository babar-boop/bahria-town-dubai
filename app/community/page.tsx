"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FAQS, PRICE_CARDS, DISTRICTS, PROJECT_DETAIL_URL, CARD_DETAIL_URL, getCardPriceLabel } from "../data";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FaqSchema from "../components/FaqSchema";
import LeadForm from "../components/LeadForm";
import AmenityIcon, { AMENITIES } from "../components/AmenityIcon";

/* Community page — built from the Figma PDF (Community__1.pdf, 18 Nov 2026),
   same design system as the home and About pages: Inria Serif headings, gold
   #b9976b, bark #7c6b57, cream #faf8f5, pill nav + official logo.
   Images are the PDF's own renders, extracted to public/images/community-*,
   except the Community Gallery, which uses BT Properties' official Waada
   renders (the same set as the home page gallery) — the PDF's gallery
   images were generic luxury interiors, not this community.
   One deliberate change vs the PDF, under Babar's authentic-data rule:
   its "Dubai South Properties for Sale" cards were six identical
   placeholders for DAMAC Island 2 (EMAAR badge, 30/70, Q1 2030, AED
   3,550,000) — a competitor's project, not BT Properties. They are
   replaced by the 8 real, verified Waada listings (same prices as the
   home page's Price Overview), in the PDF's card style, filtered by the
   Apartment / Villa / Townhouse tabs. The 6th Community Highlights
   card repeats the "Lake & Waterfronts" label over a golf-course image
   in the PDF — it is labelled "Golf & Green Living" here, matching its
   picture and the community's actual amenities. */

const STATS = [
  { top: "An integrated ecosystem of", num: "145", bottom: "Square\nKilometers" },
  { top: "Residential projects for up", num: "01", bottom: "Million\nResidents" },
  { top: "A dynamic work hub with", num: "500,000", bottom: "Job\nOpportunities" },
  { top: "Express cargo transfer only", num: "30", bottom: "Km away from\nJebel Ali Port" },
];

const TABS = [
  { key: "overview", label: "Overview", target: "overview" },
  { key: "lifestyle", label: "Lifestyle", target: "community-highlights" },
  { key: "amenities", label: "Amenities", target: "amenities" },
  { key: "education", label: "Education", target: "property-types" },
  { key: "connectivity", label: "Connectivity", target: "interactive-map" },
] as const;

const FACTS: { label: string; value: string }[] = [
  { label: "Master Developer", value: "Dubai South Properties / Dubai South" },
  { label: "Former Name", value: "Dubai World Central" },
  { label: "Location", value: "Southern Dubai" },
  { label: "Community Size", value: "Approximately 145 sq km" },
  { label: "Planned Population", value: "Approximately 1 million residents" },
  { label: "Property Types", value: "Apartments, townhouses, villas and mansions" },
  { label: "Residential District Population", value: "More than 30,000 residents" },
  { label: "Key Residential Communities", value: "The Pulse, South Bay, Hayat, South Living and South Square" },
  { label: "Major Economic Hub", value: "Al Maktoum International Airport" },
  { label: "Key Districts", value: "Residential, Aviation, Logistics, Commercial and Business districts" },
  { label: "Major Infrastructure", value: "Al Maktoum International Airport and Etihad Rail" },
  { label: "Key Road Access", value: "Emirates Road, Sheikh Mohammed bin Zayed Road and Expo Road" },
  { label: "Community Positioning", value: "Large-scale residential and employment hub within Dubai's southern growth corridor" },
  { label: "Development Status", value: "Established and undergoing substantial long-term expansion" },
];

const HIGHLIGHTS = [
  "Master-planned city spanning approximately 145 sq km in southern Dubai",
  "Planned to accommodate around one million residents at full development",
  "Built around Al Maktoum International Airport and Dubai's expanding aviation and logistics corridor",
  "Includes dedicated residential, aviation, logistics, commercial and business districts",
  "Residential development includes apartments, townhouses, villas and mansions across multiple neighbourhoods",
  "Established and growing communities include The Pulse, South Bay, Hayat, South Living and South Square",
  "The Residential District is already home to more than 30,000 residents",
  "Located beside Expo City Dubai with connectivity to major road networks and future Etihad Rail infrastructure",
];

const PROPERTY_TYPES = [
  {
    title: "Apartments",
    desc: "Apartments are available across developments such as South Living, The Pulse and South Square, with options ranging from studios and 1-bedroom units to larger 2 and 3-bedroom homes. Apartment projects tend to be concentrated closer to retail, community facilities and key transport links.",
  },
  {
    title: "Townhouses",
    desc: "Townhouses form a major part of Dubai South's family housing supply. Communities such as The Pulse and Hayat include 3, 4 and 5-bedroom townhouse options, typically arranged within landscaped residential neighbourhoods with parks, schools and recreation facilities nearby.",
  },
  {
    title: "Villas",
    desc: "Detached and semi-detached villas are available within lower-density communities such as South Bay and Hayat. These generally offer larger plots, more internal space and a more private residential setting than apartment and townhouse developments.",
  },
  {
    title: "Mansions",
    desc: "Mansions are available within selected premium developments in Dubai South. South Bay includes more than 200 waterfront mansions, with larger 5 to 7-bedroom homes positioned around its central lagoon, while mansions also form part of the planned residential mix at Hayat.",
  },
];

const COMMUNITY_HIGHLIGHTS = [
  { img: "/images/community-highlight-lake.jpg", label: "Lake & Waterfronts", alt: "Lake and waterfront community at Dubai South" },
  { img: "/images/community-highlight-park.jpg", label: "Park & Open Spaces", alt: "Park and open spaces in Dubai South" },
  { img: "/images/community-highlight-sports.jpg", label: "Sports Facilities", alt: "Aerial view of the Waada master community — sports and leisure districts" },
  { img: "/images/community-highlight-retail.jpg", label: "Retails & Dining", alt: "Pool and retail towers in Dubai South" },
  { img: "/images/community-highlight-family.jpg", label: "Family Living", alt: "Modern family villa in Dubai South" },
  { img: "/images/community-highlight-golf.jpg", label: "Golf & Green Living", alt: "Golf community and green living in Dubai South" },
];

const WHY_DUBAI_SOUTH = [
  { title: "Integrated residential district", icon: "district" },
  { title: "Designated free zone", icon: "freezone" },
  { title: "On-site visa and corporate licensing authority", icon: "visa" },
  { title: "100% corporate and personal tax exemption", icon: "tax" },
];

const GALLERY = [
  { img: "/images/orig-waada-community-pool.jpg", alt: "Community pool at Waada", span: "md:row-span-2" },
  { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom at Waada", span: "md:col-span-2" },
  { img: "/images/orig-cascada-bedroom.jpg", alt: "Bedroom at Cascada, Waada", span: "" },
  { img: "/images/orig-cascada-dining.jpg", alt: "Dining area at Cascada, Waada", span: "md:row-span-2" },
  { img: "/images/orig-rayhan-th-10.jpg", alt: "Townhouse living room at Waada", span: "" },
  { img: "/images/orig-cascada-kitchen.jpg", alt: "Kitchen and dining at Cascada, Waada", span: "" },
];

const SALE_TABS = ["Apartment", "Villa", "Townhouse"] as const;

function WhyIcon({ kind }: { kind: string }) {
  const common = "h-12 w-12 text-gold-dark";
  const paths: Record<string, React.ReactNode> = {
    district: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" className={common}>
        <path d="M4 21V5a1 1 0 011-1h8a1 1 0 011 1v16M14 9h4a1 1 0 011 1v11M2 21h20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 7h2M7 10h2M7 13h2M11 7h0M17 13h0M17 16h0" strokeLinecap="round" />
        <path d="M18 21v-2.5M20.5 21v-2.5" strokeLinecap="round" />
      </svg>
    ),
    freezone: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" className={common}>
        <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-4h6v4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 10h.01M12 10h.01M15 10h.01M9 13h.01M12 13h.01M15 13h.01" strokeLinecap="round" />
        <path d="M3 17c1-1.5 2.5-1.5 3.5 0M17.5 17c1-1.5 2.5-1.5 3.5 0" strokeLinecap="round" />
      </svg>
    ),
    visa: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" className={common}>
        <path d="M6 3h9l4 4v14H6V3z" strokeLinejoin="round" />
        <path d="M14 3v5h5M9 12h6M9 15.5h4" strokeLinecap="round" />
        <path d="M9 8l1.2 1.2L13 6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    tax: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" className={common}>
        <path d="M12 21s-6-3.5-6-8a6 6 0 1112 0c0 4.5-6 8-6 8z" strokeLinejoin="round" />
        <path d="M9.5 12.5c-.8-.8-.8-2 0-2.8s2-.8 2.8 0 .8 2 0 2.8-2 .8-2.8 0zM14.5 15.5c-.8-.8-.8-2 0-2.8s2-.8 2.8 0 .8 2 0 2.8-2 .8-2.8 0zM10.5 15.5l5-5" strokeLinecap="round" />
      </svg>
    ),
  };
  return paths[kind] ?? null;
}

export default function Community() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [saleTab, setSaleTab] = useState<(typeof SALE_TABS)[number]>("Apartment");
  const [district, setDistrict] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [showMoreSizes, setShowMoreSizes] = useState(false);
  const whyTrackRef = useRef<HTMLDivElement>(null);

  const goToTab = (key: string, target: string) => {
    setActiveTab(key);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollWhy = (dir: 1 | -1) => {
    whyTrackRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };
  const visibleSale = PRICE_CARDS.filter((c) => c.type === saleTab);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/community-hero.jpg"
            alt="Aerial view of Dubai South — boulevard, towers and green spaces"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/45" />
        </div>

        <SiteHeader
          homePrefix="/"
          onProjectSelect={(key) => {
            if (key) window.location.href = PROJECT_DETAIL_URL[key];
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-32 sm:pt-24">
          <h1 className="max-w-4xl font-display text-[34px] leading-[1.08] text-white sm:text-[56px] lg:text-[72px]">
            Live, Explore &amp;
            <span className="block">Experience Dubai South</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:mt-6 sm:text-base">
            A vibrant new community where life thrives amid modern infrastructure and lush green spaces.
            Invest in Bahria Town Dubai.
          </p>
          <form
            className="mt-8 flex max-w-xl overflow-hidden rounded-lg bg-white shadow-lg"
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("properties-for-sale")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              aria-label="Search properties"
              className="min-w-0 w-full px-4 py-3 text-base text-ink outline-none placeholder:text-stone-400 sm:px-5 sm:py-3.5 sm:text-[15px]"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex min-h-[48px] w-16 shrink-0 items-center justify-center bg-gold text-white hover:bg-gold-dark"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </div>
      </header>

      {/* ================================ STATS =============================== */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.num}
              className={`min-w-0 px-3 py-5 text-center sm:px-6 lg:py-2 ${i % 2 === 1 ? "max-lg:border-l max-lg:border-stone-300" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-stone-300" : ""} ${i > 0 ? "lg:border-l lg:border-stone-300" : ""}`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-stone-600 sm:text-[12px] sm:tracking-[0.18em]">{s.top}</p>
              <p className="mt-3 font-display text-[34px] min-[400px]:text-[42px] leading-none text-gold sm:text-[56px] lg:text-[64px]">{s.num}</p>
              <span className="mx-auto mt-4 block h-[2px] w-8 bg-gold" />
              <p className="mt-4 min-w-0 break-words whitespace-pre-line text-[11px] font-medium uppercase leading-relaxed tracking-[0.12em] text-stone-500 sm:text-[12px] sm:tracking-[0.15em]">
                {s.bottom}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================== TAB BAR =============================== */}
      <nav className="border-b border-stone-200 bg-white" aria-label="Community sections">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-4 gap-y-1 px-4 py-3 sm:justify-around sm:gap-x-10 sm:px-6 sm:py-4">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => goToTab(t.key, t.target)}
              className={`min-h-[44px] cursor-pointer px-1 py-2 text-[15px] font-semibold transition sm:text-[17px] ${activeTab === t.key
                ? "border-b-2 border-gold text-gold-dark"
                : "border-b-2 border-transparent text-stone-500 hover:text-ink"
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ==================== A COMPLETE LIFESTYLE COMMUNITY ================== */}
      <section id="overview" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[38px] leading-tight sm:text-[46px]">
              A Complete <span className="text-gold">Lifestyle Community</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              BT Dubai South is the new master community that&rsquo;s quickly becoming the favourite option
              for buyers looking for great value and a family-friendly community. Developed by Bahria at is
              a self-sufficient community with a vast range of lifestyle amenities, educational options,
              healthcare services, and retail outlets.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="/images/community-lifestyle-lagoon.jpg"
              alt="Lagoon villas in Dubai South — waterfront living"
              width={1200}
              height={1000}
              className="aspect-[6/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =========================== ABOUT DUBAI SOUTH ======================== */}
      <section id="about-dubai-south" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[38px] leading-tight sm:text-[46px]">
              About <span className="text-gold">Dubai South</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              Dubai South is a 145 sq km master-planned city in southern Dubai, developed around Al
              Maktoum International Airport and positioned close to Expo City Dubai and Jebel Ali.
              Originally launched in 2006 as Dubai World Central, the development combines residential
              communities with major aviation, logistics, commercial and business districts.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
              The Dubai South property market includes apartments, townhouses, villas and mansions across
              a growing collection of residential neighbourhoods. Established and newer developments
              include The Pulse, South Bay, South Living, Hayat and South Square, with the Residential
              District already home to more than 30,000 residents.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
              Al Maktoum International Airport is central to the long-term growth of Dubai South, with
              the wider master development planned to eventually accommodate around one million residents.
            </p>
            <a
              href="#properties-for-sale"
              className="mt-8 inline-block rounded-lg bg-gold px-7 py-3 text-[14px] font-medium text-white shadow hover:bg-gold-dark"
            >
              View Project
            </a>
          </div>
          <div className="overflow-hidden rounded-xl border border-stone-200 shadow-sm">
            {FACTS.map((f) => (
              <div key={f.label} className="grid grid-cols-1 border-b border-stone-200 last:border-b-0 sm:grid-cols-[200px_1fr] md:grid-cols-[220px_1fr]">
                <span className="flex min-w-0 items-center break-words bg-[#a5835e] px-4 py-2.5 text-[11px] font-semibold uppercase leading-snug tracking-wide text-white sm:py-3.5">
                  {f.label}
                </span>
                <span className="flex min-w-0 items-center break-words bg-white px-4 py-3 text-[13.5px] leading-snug text-ink sm:py-3.5">
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== PROJECTS FOR SALE ========================= */}
      <section id="properties-for-sale" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-stone-500">Projects for Sale</p>
        <h2 className="mt-3 font-display text-[40px] leading-tight sm:text-[48px]">
          Dubai South <span className="text-gold">Properties for Sale</span>
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {SALE_TABS.map((t) => (
            <button
              key={t}
              onClick={() => setSaleTab(t)}
              className={`rounded-full px-8 py-2.5 text-[15px] font-medium transition ${saleTab === t
                ? "bg-bark text-white shadow"
                : "border border-stone-300 bg-white text-ink hover:border-gold"
                }`}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="mt-5 text-[14px] text-stone-500">
          {visibleSale.length} {saleTab === "Apartment" ? "apartments" : saleTab === "Villa" ? "villas" : "townhouses"} · Waada by BT Properties · Plan 70/30 · Handover Q4 2028 · Starting prices, AED
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleSale.map((c) => (
            <article key={c.title} className="group relative overflow-hidden rounded-xl shadow-lg">
              <Image
                src={c.img}
                alt={c.title}
                width={1200}
                height={800}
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">Featured Developer</p>
                <p className="mt-1 font-display text-[26px] uppercase leading-tight">{c.title}</p>
                <p className="mt-1 text-[13px] text-white/85">&bull; Waada, Dubai South</p>
                <div className="mt-4 flex items-end justify-between border-t border-white/40 pt-4 text-[13px]">
                  <span>
                    <span className="block text-white/75">Plan</span>
                    <strong className="mt-0.5 block text-[16px]">70/30</strong>
                  </span>
                  <span>
                    <span className="block text-white/75">Handover</span>
                    <strong className="mt-0.5 block text-[16px]">Q4 2028</strong>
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
        <p className="mt-5 text-[12.5px] text-stone-500">
          Starting prices as listed in November 2026. Prices and availability change with each launch;
          confirm the latest with BT Properties.
        </p>
      </section>

      {/* ========================= DEVELOPMENT HIGHLIGHTS ===================== */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-stone-500">Highlights</p>
            <h2 className="mt-3 font-display text-[38px] leading-tight sm:text-[46px]">
              Development <span className="text-gold">Highlights</span>
            </h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-stone-600">
              {HIGHLIGHTS.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-xl shadow-lg lg:mt-16">
            <Image
              src="/images/community-highlights-side.jpg"
              alt="Retail and entertainment district at Dubai South at night"
              width={1200}
              height={800}
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ============================ PROPERTY TYPES ========================== */}
      <section id="property-types" className="bg-bark py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-white/70">Property Types</p>
          <h2 className="mt-3 font-display text-[38px] leading-tight sm:text-[46px]">Property Types</h2>
          <p className="mt-5 max-w-4xl text-[15px] leading-relaxed text-white/85">
            Dubai South offers a broad residential mix including apartments, townhouses, semi-detached and
            standalone villas, and larger mansion residences across its different communities.
          </p>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {PROPERTY_TYPES.map((p) => (
              <div key={p.title} className="border-t border-white/40 pt-6">
                <h3 className="font-display text-[28px]">{p.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/85">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= COMMUNITY HIGHLIGHTS ======================= */}
      <section id="community-highlights" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-[40px] sm:text-[46px]">Community Highlights</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_HIGHLIGHTS.map((h) => (
            <div key={h.label} className="overflow-hidden rounded-xl border border-stone-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <Image src={h.img} alt={h.alt} width={1200} height={650} className="h-[220px] w-full object-cover" />
              <p className="bg-cream px-4 py-5 text-center font-display text-[22px]">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================== WHY DUBAI SOUTH ========================== */}
      <section id="why-dubai-south" className="border-y border-stone-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-display text-[38px] sm:text-[44px]">Why Dubai South?</h2>
          <div className="relative mt-12">
            <button
              onClick={() => scrollWhy(-1)}
              aria-label="Previous"
              className="absolute -left-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-stone-100 p-2 text-stone-600 hover:bg-stone-200 md:block"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-6 w-6">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div ref={whyTrackRef} className="no-scrollbar flex gap-6 overflow-x-auto scroll-smooth px-8">
              {WHY_DUBAI_SOUTH.map((w) => (
                <div key={w.title} className="w-[240px] shrink-0 text-center">
                  <div className="flex justify-center">
                    <WhyIcon kind={w.icon} />
                  </div>
                  <p className="mt-5 text-[15px] leading-snug text-ink">{w.title}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => scrollWhy(1)}
              aria-label="Next"
              className="absolute -right-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-stone-100 p-2 text-stone-600 hover:bg-stone-200 md:block"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-6 w-6">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ========================== COMMUNITY GALLERY ========================= */}
      <section id="gallery" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-[40px] sm:text-[46px]">
          Community <span className="text-gold">Gallery</span>
        </h2>
        <div className="mt-8 grid auto-rows-[190px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[210px]">
          {GALLERY.map((g) => (
            <div key={g.img} className={`relative overflow-hidden rounded-xl ${g.span}`}>
              <Image src={g.img} alt={g.alt} fill className="object-cover transition duration-500 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* ========================= AMENITIES & FACILITIES ===================== */}
      <section id="amenities" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[32px] leading-tight sm:text-[46px]">
            Amenities &amp; <span className="text-gold">Facilities</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {AMENITIES.map((a) => (
              <div
                key={a.name}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-gold/50 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:px-5 sm:py-6"
              >
                <AmenityIcon kind={a.icon} />
                <span className="min-w-0 break-words text-[13.5px] font-medium leading-snug sm:text-[14px]">{a.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== INTERACTIVE MAP =========================== */}
      <section id="interactive-map" className="relative overflow-hidden bg-bark py-20">
        <div className="absolute inset-0 opacity-[0.10]">
          <Image src="/images/orig-waada-masterplan-plan.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="max-w-xl font-display text-[38px] leading-tight text-white sm:text-[46px]">
            Find Your District Within The Masterplan
          </h2>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div className="overflow-hidden rounded-xl border border-white/20 shadow-xl">
              <Image
                src="/images/community-masterplan.jpg"
                alt={`Waada masterplan — ${DISTRICTS[district].name} district`}
                width={1233}
                height={764}
                className="h-auto w-full object-cover"
              />
              <p className="bg-black/40 px-4 py-2.5 text-[13px] text-white/90">
                Selected district: <strong>{DISTRICTS[district].name}</strong> — {DISTRICTS[district].desc}
              </p>
            </div>
            <div>
              {DISTRICTS.map((d, i) => (
                <button
                  key={d.name}
                  onClick={() => setDistrict(i)}
                  className={`block w-full border-b border-white/25 py-5 text-left transition ${district === i ? "pl-2" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  <span className="font-display text-[26px] text-white">{d.name}</span>
                  <span className="mt-1 block text-[12px] uppercase tracking-[0.18em] text-white/75">{d.desc}</span>
                </button>
              ))}
              <a
                href="#contact"
                className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-[14px] font-medium text-bark shadow hover:bg-gold-light"
              >
                Request Location Details
              </a>
              <a
                href="/master-plan"
                className="mt-4 block text-[14px] font-medium text-white underline underline-offset-4 hover:text-gold-light"
              >
                View the Dubai South master plan &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="space-y-10 text-[15px] leading-relaxed text-stone-600">
          <div>
            <h3 className="text-[17px] font-semibold text-gold-dark">Villas for sale in Bahria Town</h3>
            <p className="mt-2">
              There are multiple platforms and local agents where you can explore real estate opportunities
              in Bahria Town Dubai, the most prestigious place to live. These are the most popular websites
              where anyone can find real estate listings easily with just one click in Dubai.
            </p>
            <p className="mt-2">
              BT Properties Bahria Town Dubai South project has different types of villas available for
              buying in Dubai including:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>3-Bedroom Villa in Bahria Town Dubai</li>
              <li>4-Bedroom Villa in Bahria Town</li>
              <li>5-Bedroom Villa in Bahria Town</li>
            </ul>
          </div>
          <div>
            <h3 className="text-[17px] font-semibold text-gold-dark">Plots for sale in Bahria Town</h3>
            <p className="mt-2">
              Bahria Town is a well-known and flourishing real estate development company in Dubai. It offers
              cutting-edge living experiences with luxurious apartments and beautiful villas. BT Properties
              Bahria Town Dubai South project provides world-class amenities along with serene parks and
              medical facilities.
            </p>
          </div>
          <div>
            <h3 className="text-[17px] font-semibold text-gold-dark">Luxury amenities</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Futuristic kitchens and appliances</li>
              <li>Spacious bedrooms and bathrooms</li>
              <li>Private gardens</li>
              <li>Parking spaces</li>
              <li>24/7 security and maintenance services</li>
            </ul>
          </div>
          <div>
            <h3 className="text-[17px] font-semibold text-gold-dark">Properties in Bahria Town Dubai</h3>
            <p className="mt-2">
              Bahria Town offers a wide range of homes designed to meet the needs of modern living. Whether
              you&rsquo;re searching for a stylish apartment, a spacious townhouse, or a luxurious villa,
              this community has something for everyone.
            </p>
          </div>
          <div>
            <h3 className="text-[17px] font-semibold text-gold-dark">Apartments in Bahria Town Dubai</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Studio: 440–450 sq ft</li>
              <li>1 Bedroom: 750–810 sq ft</li>
              <li>2 Bedrooms: 1150–1300 sq ft (includes maid&rsquo;s room)</li>
              <li>
                3 Bedrooms: 1700–1950 sq ft (includes maid&rsquo;s room)
                {!showMoreSizes && (
                  <>
                    ...{" "}
                    <button
                      onClick={() => setShowMoreSizes(true)}
                      className="font-semibold text-gold-dark underline underline-offset-2"
                    >
                      show more
                    </button>
                  </>
                )}
              </li>
              {showMoreSizes && (
                <>
                  <li>3 Bedroom Townhouse: 1,862 sq ft</li>
                  <li>4 Bedroom Townhouse: 2,605 sq ft</li>
                  <li>4 Bedroom Villa: 3,606 sq ft</li>
                  <li>
                    6 Bedroom Villa: 4,564 sq ft{" "}
                    <button
                      onClick={() => setShowMoreSizes(false)}
                      className="font-semibold text-gold-dark underline underline-offset-2"
                    >
                      show less
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={FAQS} />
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
              {[0, 1].map((col) => (
                <div key={col} className="space-y-4">
                  {FAQS.map((f, i) => ({ ...f, i }))
                    .filter((_, i) => i % 2 === col)
                    .map((f) => {
                      const open = openFaq === f.i;
                      return (
                        <button
                          type="button"
                          key={f.q}
                          onClick={() => setOpenFaq(open ? -1 : f.i)}
                          className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white"
                        >
                          <span className="pointer-events-none flex items-start justify-between gap-3">
                            <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">{f.q}</span>
                            <span className="shrink-0 text-[20px] leading-none text-gold-dark">{open ? "−" : "+"}</span>
                          </span>
                          {open && <span className="mt-3 block text-[13.5px] normal-case leading-relaxed tracking-normal text-stone-600">{f.a}</span>}
                        </button>
                      );
                    })}
                </div>
              ))}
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
