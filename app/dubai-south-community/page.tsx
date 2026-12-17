"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PROPERTY_DETAILS, DISTRICTS, PROJECT_DETAIL_URL } from "../data";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FaqSchema from "../components/FaqSchema";
import LeadForm from "../components/LeadForm";
import AmenityIcon from "../components/AmenityIcon";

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
  { label: "Master Developer", value: "Dubai South Properties" },
  { label: "Total Area", value: "About 145 sq km" },
  { label: "Planned Population", value: "About 1 million residents" },
  { label: "Property Types", value: "Apartments, townhouses, villas, mansions" },
  { label: "Existing District Residents", value: "Over 30,000 residents" },
  { label: "Main Neighbourhoods", value: "The Pulse, South Bay, Hayat, South Living, South Square" },
  { label: "Employment Anchor", value: "Al Maktoum International Airport" },
  { label: "Districts", value: "Residential, aviation, logistics, commercial, business zones" },
  { label: "Key Infrastructure", value: "Al Maktoum Airport and Etihad Rail" },
  { label: "Road Links", value: "Emirates Road, Sheikh Mohammed bin Zayed Road, Expo Road" },
  { label: "Market Position", value: "Dubai South Property hub in the city’s southern growth corridor" },
  { label: "Current Stage", value: "Established, with major expansion ahead" },
];

const HIGHLIGHTS = [
  "A 145 sq km master-planned city in southern Dubai",
  "Designed for about one million residents at full build-out",
  "Centred on Al Maktoum Airport and Dubai’s growing logistics corridor",
  "Separate residential, aviation, logistics and business districts",
  "Dubai South townhouses for sale beside apartments, villas, mansions",
  "Growing communities: The Pulse, South Bay, Hayat, South Living",
  "The Residential District already has 30,000+ residents",
  "Beside Expo City Dubai, with major roads and Etihad Rail links",
];

const PROPERTY_TYPES = [
  {
    title: "Apartments",
    desc: "Dubai South apartments for sale run from compact units to family-sized homes, including a studio for sale in Dubai South, and cluster near shops and transport links. Dubai South property prices vary by size.",
  },
  {
    title: "Townhouses",
    desc: "Dubai South townhouses for sale make up much of the family supply, with 3 to 5 bedrooms in The Pulse and Hayat, set in landscaped streets near parks, schools and recreation.",
  },
  {
    title: "Villas",
    desc: "Dubai South villas for sale suit families wanting space, privacy and green surroundings. Buyers can compare Dubai South property prices and browse Properties for sale in Dubai South through BT Properties, whose Bahria Town Dubai South project offers villas in various sizes.",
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
  { title: "On site visa and corporate licensing authority", icon: "visa" },
  { title: "100% corporate and personal tax exemption", icon: "tax" },
];

const COMMUNITY_AMENITIES = [
  { name: "International School", icon: "school" },
  { name: "Nursery & Kindergartens", icon: "nursery" },
  { name: "Hospital", icon: "hospital" },
  { name: "Community Mosque", icon: "mosque" },
  { name: "Retail Centres", icon: "retail" },
  { name: "5-Star Hotel", icon: "hotel" },
  { name: "Cultural Centre", icon: "cultural" },
  { name: "Parks & Linear Parks", icon: "parks" },
  { name: "Walking & Cycling Paths", icon: "trails" },
  { name: "Sports Courts", icon: "sports" },
  { name: "Eiffel Tower & Fountain", icon: "eiffel" },
  { name: "150,000+ m² Green Space", icon: "green" },
];

const COMMUNITY_FAQS = [
  {
    q: "1. What is Dubai South?",
    a: "Dubai South is a 145 sq km master-planned city built around Al Maktoum International Airport and Expo City Dubai. It is designed as a self-contained aerotropolis where people can live, work, shop, and travel, located between Dubai and Abu Dhabi near Jebel Ali.",
  },
  {
    q: "2. Is Dubai South a good investment?",
    a: "Yes, Dubai South is attracting investors because of the Al Maktoum Airport expansion, employment hubs in aviation, logistics, and e-commerce, and entry prices that are traditionally lower per sq ft than Downtown Dubai, Dubai Marina, and Palm Jumeirah, with strong long-term upside potential.",
  },
  {
    q: "3. What is Waada Dubai South?",
    a: "Waada Dubai South is a new off-plan master community by BT Properties, the international arm of Bahria Town (founded in 1995). It offers studios, 1 to 3-bedroom apartments, 3 and 4-bedroom townhouses, 4 to 6-bedroom villas, and signature mansions, with green spaces and waterways.",
  },
  {
    q: "4. What is the Waada Dubai South price?",
    a: "Waada Dubai South price starts from around AED 460,000 for studios. Prices depend on unit type and listing source. For example, 3-bedroom townhouses in Rayhan 1 start from about AED 2.7 million. Always confirm the price for your specific unit with the developer or an authorised broker.",
  },
  {
    q: "5. What is the Waada Dubai South payment plan?",
    a: "The BT Properties Waada payment plan is commonly listed as 10% down payment at booking, 55% during construction, 5% on handover, and 30% post-handover within 24 months. Plans can differ between phases and unit types, so request the current payment schedule in writing.",
  },
  {
    q: "6. When is the Waada Dubai South handover date?",
    a: "Waada Phase 1 handover is expected in Q4 2028, with some projects listed for Q4 2028 to Q1 2029. For example, Rayhan 1 townhouses are expected in Q4 2028. Confirm the exact handover date for your chosen project before booking.",
  },
  {
    q: "7. What types of properties are available in Dubai South for sale?",
    a: "Dubai South properties for sale include studios, 1 to 3-bedroom apartments, 2 to 4-bedroom townhouses, and 3 to 6-bedroom villas. The market has a mix of ready homes and off-plan projects from master developers, government-backed entities, and private developers.",
  },
  {
    q: "8. Is a studio for sale in Dubai South a good investment?",
    a: "Yes, a studio for sale in Dubai South is popular with first-time investors because it has the lowest entry price, lower service charges in absolute terms, and strong rental demand from airport and logistics staff, single professionals, and short-term renters.",
  },
  {
    q: "9. Should I buy off-plan or ready property in Dubai South?",
    a: "Off-plan Dubai South property usually has a lower launch price, staged payment plans, and higher capital appreciation potential, but comes with delivery risk. Ready property costs more upfront but offers immediate rental income and physical inspection before buying.",
  },
  {
    q: "10. What are the extra costs of buying property in Dubai South?",
    a: "Apart from the purchase price, buyers should budget for the DLD transfer fee of 4%, agency commission of around 2% (mainly on secondary sales), mortgage registration and valuation fees if financing, trustee and admin fees, and annual service charges per sq ft, which vary by community and building.",
  },
];

const GALLERY = [
  { img: "/images/orig-waada-community-pool.jpg", alt: "Community pool at Waada", span: "md:row-span-2" },
  { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom at Waada", span: "md:col-span-2" },
  { img: "/images/orig-cascada-bedroom.jpg", alt: "Bedroom at Cascada, Waada", span: "" },
  { img: "/images/orig-cascada-dining.jpg", alt: "Dining area at Cascada, Waada", span: "md:row-span-2" },
  { img: "/images/orig-rayhan-th-10.jpg", alt: "Townhouse living room at Waada", span: "" },
  { img: "/images/orig-cascada-kitchen.jpg", alt: "Kitchen and dining at Cascada, Waada", span: "" },
];

const SALE_TABS = ["All", "Apartment", "Villa", "Townhouse"] as const;

const SALE_PROJECTS_BY_TAB: Record<(typeof SALE_TABS)[number], string[]> = {
  All: ["waada", "altura", "altura-2", "cascada", "cascada-2", "raima", "raiha", "rayhan"],
  Apartment: ["waada", "altura", "altura-2", "cascada", "cascada-2"],
  Villa: ["raima", "raiha"],
  Townhouse: ["rayhan"],
};

function formatPlanLabel(plan?: string) {
  if (plan === "soon") return "Update Soon";
  return "70/30";
}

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
  const [saleTab, setSaleTab] = useState<(typeof SALE_TABS)[number]>("All");
  const [district, setDistrict] = useState(0);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const whyTrackRef = useRef<HTMLDivElement>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? [] : [idx]));
  };

  const indexedFaqs = COMMUNITY_FAQS.map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);

  const goToTab = (key: string, target: string) => {
    setActiveTab(key);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollWhy = (dir: 1 | -1) => {
    whyTrackRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };
  const visibleSale = SALE_PROJECTS_BY_TAB[saleTab]
    .map((slug) => PROPERTY_DETAILS[slug])
    .filter(Boolean);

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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-28 sm:pt-20">
          <h1 className="max-w-5xl font-display text-[30px] leading-[1.1] text-white sm:text-[46px] lg:text-[58px]">
            Property for Sale in
            <span className="block">Dubai South by BT Properties</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:mt-6 sm:text-base">
            Find your next home in a fast-growing southern Dubai community. Explore Dubai South properties for sale today.{" "}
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
              className="flex min-h-[48px] w-16 shrink-0 cursor-pointer items-center justify-center bg-gold text-white hover:bg-gold-dark"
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
              <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-stone-600 sm:text-[12px] sm:tracking-[0.18em]">{s.top}</p>
              <p className="mt-3 font-display text-[32px] min-[400px]:text-[42px] leading-none text-gold sm:text-[56px] lg:text-[64px]">{s.num}</p>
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
            <a
              key={t.key}
              href={`#${t.target}`}
              onClick={(e) => {
                e.preventDefault();
                goToTab(t.key, t.target);
              }}
              className={`inline-flex min-h-[44px] cursor-pointer items-center px-1 py-2 text-[15px] font-semibold transition sm:text-[17px] ${activeTab === t.key
                ? "border-b-2 border-gold text-gold-dark"
                : "border-b-2 border-transparent text-stone-500 hover:text-ink"
                }`}
            >
              {t.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ==================== A COMMUNITY BUILT FOR LIVING ==================== */}
      <section id="overview" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[38px] leading-tight sm:text-[46px]">
              A Community <span className="text-gold">Built for Living</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              Bahria Town Dubai South is a master community that pairs strong value with a family-first setting.
              With schools, healthcare, shops and leisure close by, it suits anyone weighing an off-plan Dubai
              South investment or Dubai South Properties.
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
              Dubai South is a 145 sq km master-planned city in southern Dubai, built around Al Maktoum
              International Airport beside Expo City Dubai and Jebel Ali. Launched in 2006 as Dubai World
              Central, it blends homes with aviation, logistics and business zones, which underpins Dubai South
              property demand.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
              Properties for sale in Dubai South span apartments, townhouses, villas and mansions across several
              neighbourhoods, from The Pulse and South Bay to South Living, Hayat and South Square. Over 30,000
              people already live in the Residential District.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
              Al Maktoum International Airport anchors long-term growth, and the master plan aims for roughly one
              million residents. Many see Dubai South off-plan homes as an early entry.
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
      <section id="properties-for-sale" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-14 sm:px-6 sm:pb-20">
        <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-stone-500">Projects for sale</p>
        <h2 className="mt-3 font-display text-[32px] leading-tight sm:text-[48px]">
          Dubai South <span className="text-gold">Properties for Sale</span>
        </h2>
        <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
          {SALE_TABS.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setSaleTab(t)}
              className={`min-h-[44px] cursor-pointer rounded-full px-6 py-2.5 text-[14.5px] font-medium transition sm:px-8 sm:text-[15px] ${saleTab === t
                ? "bg-bark text-white shadow"
                : "border border-stone-300 bg-white text-ink hover:border-gold"
                }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleSale.map((p) => (
            <a
              key={p.slug}
              href={`/project/${p.slug}`}
              className="group relative block overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={p.hero}
                alt={p.name}
                width={1200}
                height={800}
                className="h-[460px] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
              <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">
                Offplan Project
              </span>
              <span className="absolute right-4 top-4 rounded-md bg-white px-3 py-1.5 text-[12px] font-bold tracking-wide text-ink">
                BT PROPERTIES
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="font-display text-[26px] uppercase leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">{p.name}</p>
                <p className="mt-1 text-[13px] text-white/85">&bull; Dubai South</p>
                <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/40 pt-4 text-[12.5px] sm:text-[13px]">
                  <span className="min-w-0">
                    <span className="block text-white/75">Plan</span>
                    <strong className="mt-0.5 block text-[14px] sm:text-[16px]">{formatPlanLabel(p.paymentPlan)}</strong>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-white/75">Handover</span>
                    <strong className="mt-0.5 block text-[14px] sm:text-[16px]">{p.handover || "TBA"}</strong>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-white/75">Price</span>
                    <strong className="mt-0.5 block text-[14px] sm:text-[16px]">Ask For Price</strong>
                  </span>
                </div>
                <span className="mt-4 block rounded-lg bg-white py-3 text-center text-[14px] font-semibold text-gold-dark transition group-hover:bg-gold-light">
                  View Project
                </span>
              </div>
            </a>
          ))}
        </div>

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
      <section id="property-types" className="scroll-mt-24 bg-bark py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-white/70">Property types</p>
          <h2 className="mt-3 font-display text-[38px] leading-tight sm:text-[46px]">Home Types</h2>
          <p className="mt-5 max-w-4xl text-[15px] leading-relaxed text-white/85">
            Dubai South Properties range from a studio for sale in Dubai South to apartments, townhouses, villas
            and mansions.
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
      <section id="community-highlights" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6">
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
      <section id="amenities" className="scroll-mt-24 bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[32px] leading-tight sm:text-[46px]">
            Amenities &amp; <span className="text-gold">Facilities</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {COMMUNITY_AMENITIES.map((a) => (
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
      <section id="interactive-map" className="relative scroll-mt-24 overflow-hidden bg-bark py-14 sm:py-20">
        <div className="absolute inset-0 opacity-[0.10]">
          <Image src="/images/orig-waada-masterplan-plan.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="max-w-xl font-display text-[30px] leading-tight text-white sm:text-[46px]">
            Find Your District Within The Masterplan
          </h2>
          <div className="mt-8 grid items-start gap-8 sm:mt-10 sm:gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div className="min-w-0 overflow-hidden rounded-xl border border-white/20 shadow-xl">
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
            <div className="min-w-0">
              {DISTRICTS.map((d, i) => (
                <button
                  type="button"
                  key={d.name}
                  onClick={() => setDistrict(i)}
                  className={`block w-full cursor-pointer border-b border-white/25 py-5 text-left transition ${district === i ? "pl-2" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  <span className="font-display text-[26px] text-white">{d.name}</span>
                  <span className="mt-1 block text-[12px] uppercase tracking-[0.18em] text-white/75">{d.desc}</span>
                </button>
              ))}
              <a
                href="#contact"
                className="mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-7 py-3 text-[14px] font-medium text-bark shadow hover:bg-gold-light sm:w-auto"
              >
                Request Location Details
              </a>
              <div>
                <a
                  href="/master-plan"
                  className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-medium text-white underline underline-offset-4 hover:text-gold-light"
                >
                  View the Dubai South master plan &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section id="seo-content" className="scroll-mt-6 mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
          <div>
            <p>
              Dubai South has moved from master plan to one of the most talked-about residential and investment
              destinations in the UAE. Built around Al Maktoum International Airport and the former Expo 2020
              site, the 145-square-kilometre development is designed as a self-contained city where people live,
              work, shop and travel. Whether you are comparing Dubai South properties for sale or exploring Dubai
              South off-plan launches such as Waada Dubai South, this guide covers what you need to know before
              you buy.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Why Dubai South Is Attracting Investors
            </h2>
            <p className="mt-1.5">
              Dubai South is a planned “aerotropolis,” a city built around an airport. Al Maktoum International
              Airport, also known as Dubai World Central, is central to Dubai’s long-term aviation strategy.
              Authorities have announced a major expansion that aims to make it one of the largest airports in
              the world, and that kind of infrastructure investment tends to pull jobs, residents and rental
              demand along with it.
            </p>
            <p className="mt-2">For buyers, this translates into three core advantages:</p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li>
                <strong>Employment hubs on the doorstep.</strong> Logistics, aviation, e-commerce, aerospace and
                light industrial companies are clustering here, creating steady demand from professionals who
                want to live close to work.
              </li>
              <li>
                <strong>Strategic location.</strong> The community sits between Dubai and Abu Dhabi, with access
                to Sheikh Zayed Road, Emirates Road, Al Maktoum Airport, Jebel Ali Port and the Etihad Rail
                network.
              </li>
              <li>
                <strong>Entry prices below central Dubai.</strong> Compared with Downtown Dubai, Dubai Marina or
                Palm Jumeirah, Dubai South has traditionally offered lower prices per square foot with strong
                long-term upside.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Dubai South at a Glance
            </h2>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full text-left text-[13.5px] sm:text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="w-[38%] px-3.5 py-2.5 sm:w-1/3 sm:px-5">Feature</th>
                    <th className="px-3.5 py-2.5 sm:px-5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Development size", "Approx. 145 sq km"],
                    ["Anchor assets", "Al Maktoum International Airport, Expo City Dubai, logistics and business districts"],
                    ["Location", "Between Dubai and Abu Dhabi, near Jebel Ali"],
                    ["Key connections", "Sheikh Zayed Road, Emirates Road, Etihad Rail, Jebel Ali Port"],
                    ["Property types", "Studios, apartments, townhouses, villas"],
                    ["Main buyer groups", "Investors, first-time buyers, families, aviation and logistics professionals"],
                    ["Market type", "Mix of ready homes and off-plan projects"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-3.5 py-2.5 font-semibold text-stone-700 sm:px-5">{k}</td>
                      <td className="px-3.5 py-2.5 sm:px-5">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Understanding the Dubai South Property Market
            </h2>
            <p className="mt-1.5">
              The Dubai South property market is shaped by a mix of master developers, government-backed entities
              and private developers. Communities range from affordable apartment clusters and canal-style
              residences to golf-course villas and family townhouses.
            </p>
            <p className="mt-2">
              Because the area is still developing, supply is a blend of ready homes and off-plan projects.
              Buyers can choose between moving in or renting out quickly, and committing to a payment plan on a
              project that will complete in two to four years.
            </p>
            <p className="mt-2">Key themes shaping the market include:</p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li><strong>Infrastructure-led growth.</strong> Airport expansion, road upgrades and rail connectivity continue to improve accessibility.</li>
              <li><strong>Population growth.</strong> Dubai’s resident population has been rising steadily, and the city’s urban plans encourage new growth corridors beyond the coast.</li>
              <li><strong>Flexible payment plans.</strong> Developers frequently offer staged payments, which lowers the upfront capital needed.</li>
              <li><strong>Diverse product mix.</strong> From compact studios to multi-bedroom villas, there is something for first-time buyers, investors and families.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Waada Dubai South by BT Properties
            </h2>
            <p className="mt-1.5">
              Among the newer launches, Waada Dubai South has drawn strong attention from off-plan buyers. BT
              Properties describes WAADA as an ambitious new community in Dubai South, with Al Maktoum
              International Airport and major business districts just minutes away. BT Properties is the
              international arm of Bahria Town, which was founded in 1995.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">What Is Offered at Waada</h3>
            <p className="mt-1">
              The community is a master-planned development offering studios, one- to three-bedroom apartments,
              three- and four-bedroom townhouses, four- to six-bedroom villas and signature mansions. The project
              highlights green spaces and waterways as part of its setting. For anyone searching for{" "}
              <a
                href="/"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
              >
                BT Properties
              </a>{" "}
              Waada options, this range means there is an entry point for almost every budget, from a
              compact studio to a family townhouse or a large villa.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Waada Dubai South Price</h3>
            <p className="mt-1">
              Pricing is the first question buyers ask about{" "}
              <a
                href="/prices"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
              >
                Waada Dubai price
              </a>
              , and the answer depends on the unit type and the listing source. One developer-linked listing shows prices starting from AED
              460,000 for studios, with an expected completion in 2029. Other sources describe handover as Q4
              2028. A separate portal shows a different launch figure, with a starting price of AED 1,324,000 for
              its listed unit mix. The gap reflects different unit types and listing dates, so confirm the Waada
              Dubai South price for the specific unit you want directly with the developer or an authorised
              broker.
            </p>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full min-w-[560px] text-left text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="px-5 py-2.5">Unit type</th>
                    <th className="px-5 py-2.5">Indicative starting point</th>
                    <th className="px-5 py-2.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Studio and apartments", "On request", "Entry-level, Phase 1 clusters"],
                    ["3-bedroom townhouse", "On request", "Rayhan 1, about 2,731 sq ft"],
                    ["4-bedroom townhouse", "On request", "Rayhan 1, about 2,934 to 2,943 sq ft"],
                    ["Villas and mansions", "On request", "Confirm with the developer"],
                  ].map(([a, b, c], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-5 py-2.5 font-semibold text-stone-700">{a}</td>
                      <td className="px-5 py-2.5">{b}</td>
                      <td className="px-5 py-2.5">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">BT Properties Waada Payment Plan</h3>
            <p className="mt-1">
              The{" "}
              <a
                href="/payment-plan"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
              >
                BT Properties Waada payment plan
              </a>{" "}
              is one of the main attractions. Several sources describe it in headline form as an easy 70/30 plan with handover in Q4 2028. For the
              Rayhan 1 townhouses, the breakdown is listed as 10% down payment, 55% during construction, 5% on completion and 30% in the
              two years after handover.
            </p>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full min-w-[560px] text-left text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="px-5 py-2.5">Payment stage</th>
                    <th className="px-5 py-2.5">Share</th>
                    <th className="px-5 py-2.5">Timing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Down payment", "10%", "At booking"],
                    ["During construction", "55%", "Linked to milestones"],
                    ["On handover", "5%", "At completion"],
                    ["Post-handover", "30%", "Within 24 months after handover"],
                  ].map(([a, b, c], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-5 py-2.5 font-semibold text-stone-700">{a}</td>
                      <td className="px-5 py-2.5">{b}</td>
                      <td className="px-5 py-2.5">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2">
              Plans can differ between phases and unit types, so always request the current payment schedule in
              writing.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">
              Waada Townhouses in Dubai South
            </h3>
            <p className="mt-1">
              Families searching for Waada townhouses will mostly be looking at Rayhan 1. Rayhan 1 offers three-
              and four-bedroom townhouses, with expected handover in Q4 2028. Listed community amenities include
              security and concierge, shopping and retail outlets, a swimming pool, a tennis court and a yoga
              deck. If you want{" "}
              <a
                href="/townhouses"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
              >
                Waada townhouses
              </a>{" "}
              Dubai South as a family home or a rental asset, these larger
              units sit in the mid-to-upper price bracket compared with apartments but offer more space and a
              garden-style layout.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Is Waada a Good Fit for You?</h3>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full text-left text-[13.5px] sm:text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="w-1/2 px-3.5 py-2.5 sm:px-5">Buyer goal</th>
                    <th className="px-3.5 py-2.5 sm:px-5">Suggested Waada option</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Lowest entry price", "Studio or 1-bedroom apartment"],
                    ["Rental income", "1 and 2-bedroom apartments"],
                    ["Family home", "3 or 4-bedroom townhouse"],
                    ["Premium lifestyle", "Villas and mansions"],
                  ].map(([a, b], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-3.5 py-2.5 font-semibold text-stone-700 sm:px-5">{a}</td>
                      <td className="px-3.5 py-2.5 sm:px-5">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Dubai South Off-Plan: What Buyers Should Know
            </h2>
            <p className="mt-1.5">
              Interest in Dubai South off-plan and off-plan Dubai South investment has been strong because the
              model suits the area’s growth stage. Buying off-plan means purchasing a property before or during
              construction, usually at a lower price than the finished unit would command.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Benefits of buying off-plan in Dubai South</h3>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li><strong>Lower entry price.</strong> Launch pricing is typically below the expected value at handover.</li>
              <li><strong>Post-handover and staged payment plans.</strong> Many developers split payments across construction milestones, and some extend payments beyond handover.</li>
              <li><strong>Capital appreciation potential.</strong> If the surrounding infrastructure and amenities arrive on schedule, values can rise before you receive the keys.</li>
              <li><strong>Choice of units.</strong> Early buyers get first pick of floors, views and layouts.</li>
            </ul>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Risks to weigh</h3>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li><strong>Construction timelines.</strong> Delays can happen, so check the developer’s delivery history.</li>
              <li><strong>Market cycles.</strong> Prices move, and a rising market is not guaranteed.</li>
              <li><strong>Regulation.</strong> Dubai requires off-plan payments to go into an escrow account regulated by the Dubai Land Department (DLD), which protects buyers. Always confirm the project is registered with the DLD and RERA before paying a deposit.</li>
            </ul>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Off-Plan vs Ready Property in Dubai South</h3>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full min-w-[560px] text-left text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="px-5 py-2.5">Factor</th>
                    <th className="px-5 py-2.5">Off-Plan</th>
                    <th className="px-5 py-2.5">Ready</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Purchase price", "Usually lower at launch", "Usually higher, reflecting completion"],
                    ["Payment structure", "Staged plan, sometimes post-handover", "Full payment or mortgage at purchase"],
                    ["Rental income", "Starts after handover", "Can begin immediately"],
                    ["Appreciation potential", "Higher if the area develops on schedule", "More moderate and more predictable"],
                    ["Delivery risk", "Present (delays possible)", "None"],
                    ["Inspection", "Based on plans and show units", "Physical inspection before buying"],
                    ["Best for", "Capital growth, lower upfront capital", "Immediate income or move-in"],
                  ].map(([a, b, c], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-5 py-2.5 font-semibold text-stone-700">{a}</td>
                      <td className="px-5 py-2.5">{b}</td>
                      <td className="px-5 py-2.5">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2.5">
              When reviewing Dubai South off plan projects, look closely at the developer’s track record, the
              project’s master plan, its distance from the airport and rail links, and the schedule for nearby
              schools, retail and healthcare.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Buy Property in Dubai South
            </h2>
            <p className="mt-1.5">
              Planning to buy property in Dubai South? Explore a range of Dubai South properties for
              sale, with options for first-time buyers, growing families and investors. Browse
              apartments for sale in Dubai South if you want a manageable, modern home, or consider
              townhouses for sale in Dubai South for extra space and privacy. Compare prices,
              layouts, payment plans and handover dates across the available Dubai South apartments
              for sale and townhouses to find the right fit. Contact BT Properties today for current
              availability and make your next move with confidence.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Dubai South Apartments for Sale
            </h2>
            <p className="mt-1.5">
              Dubai South apartments for sale attract the widest range of buyers, from first-time owners to
              portfolio investors. Apartments are generally concentrated in mid-rise residential clusters, many
              surrounded by landscaped parks, lakes or walking trails.
            </p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li>Studios, compact and efficient, favoured by single professionals and short-term renters.</li>
              <li>One-bedroom apartments, the most liquid unit type, popular with couples and airport-sector employees.</li>
              <li>Two- and three-bedroom apartments, which suit small families and sharers.</li>
            </ul>
            <p className="mt-2">
              Apartment communities often include shared pools, gyms, children’s play areas, retail podiums and
              landscaped green spaces. For investors, apartments are the simplest way to build a rental portfolio
              in Dubai South. Lower purchase prices can produce competitive gross rental yields compared with
              more expensive districts, though you should always verify current rents and service charges before
              buying.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Studio for Sale in Dubai South
            </h2>
            <p className="mt-1.5">
              If your budget is limited or your goal is a strong rental yield, a studio for sale in Dubai South
              deserves attention. Studios are typically the most affordable way to own property in Dubai, with a
              lower ticket price and a smaller service-charge bill in absolute terms.
            </p>
            <h3 className="font-display mt-3 text-[17px] font-semibold text-gold-dark">Who buys studios?</h3>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li>First-time investors testing the Dubai market with a small commitment.</li>
              <li>Airport and logistics staff who want to be near their workplace.</li>
              <li>Short- and mid-term renters, including contractors and relocating professionals.</li>
              <li>Buyers seeking a residence visa route. Check the latest Golden Visa and residency thresholds with an official source, as the rules change periodically.</li>
            </ul>
            <p className="mt-2">
              Things to check before buying a studio: net internal area, annual service charges per square foot,
              whether short-term holiday rentals are allowed, and proximity to the airport, Expo City and
              everyday retail.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Dubai South Townhouses for Sale
            </h2>
            <p className="mt-1.5">
              For families and long-term owners, Dubai South townhouses for sale strike a balance between
              apartment convenience and villa space. Townhouses usually offer two to four bedrooms over multiple
              floors, a private garden or terrace, parking and access to community amenities.
            </p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li>More space for the price than many established suburbs.</li>
              <li>Family-friendly layouts in gated clusters with parks and playgrounds.</li>
              <li>Strong tenant demand from families relocating for aviation and logistics jobs.</li>
              <li>Capital growth potential as the area matures and amenities are completed.</li>
            </ul>
            <p className="mt-2">
              If you are buying for end-use, check the school plans in and around the community, since access to
              education often decides a family’s choice of neighbourhood.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Dubai South Villas for Sale
            </h2>
            <p className="mt-1.5">
              At the premium end, Dubai South villas for sale offer larger plots, private gardens and in some
              cases views over golf courses or lakes. Typical features include three- to six-bedroom layouts with
              maids’ rooms, covered parking, private pools or gardens, and access to clubhouses, parks and
              retail.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Property Types Compared</h3>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full min-w-[560px] text-left text-[13.5px] sm:text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="px-4 py-2.5">Type</th>
                    <th className="px-4 py-2.5">Typical bedrooms</th>
                    <th className="px-4 py-2.5">Best for</th>
                    <th className="px-4 py-2.5">Main advantage</th>
                    <th className="px-4 py-2.5">Main consideration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Studio", "0", "First-time investors, singles", "Lowest entry price", "Smaller space, service charges per sq ft"],
                    ["Apartment", "1 to 3", "Investors, couples, small families", "Most liquid, easy to rent", "Shared facilities, service charges"],
                    ["Townhouse", "2 to 4", "Families, long-term owners", "Space and garden at a mid-range price", "Higher budget than apartments"],
                    ["Villa", "3 to 6", "End-users, premium buyers", "Privacy and large plots", "Highest budget, slower resale"],
                  ].map(([a, b, c, d, e], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-4 py-2.5 font-semibold text-stone-700">{a}</td>
                      <td className="px-4 py-2.5">{b}</td>
                      <td className="px-4 py-2.5">{c}</td>
                      <td className="px-4 py-2.5">{d}</td>
                      <td className="px-4 py-2.5">{e}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Dubai South Property Prices: What to Expect
            </h2>
            <p className="mt-1.5">
              Pricing is the question every buyer asks, and the honest answer is that Dubai South property prices
              vary by developer, project, proximity to the airport and Expo City, and the stage of construction.
            </p>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full text-left text-[13.5px] sm:text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="w-[45%] px-3.5 py-2.5 sm:w-1/2 sm:px-5">Property type</th>
                    <th className="px-3.5 py-2.5 sm:px-5">Typical positioning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Studios", "Entry-level, among the most affordable in Dubai"],
                    ["1-bedroom apartments", "Lower-to-mid budget range"],
                    ["2- and 3-bedroom apartments", "Mid-range"],
                    ["Townhouses", "Mid-to-upper range, good value for size"],
                    ["Villas", "Upper range, still below many established villa communities"],
                  ].map(([a, b], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-3.5 py-2.5 font-semibold text-stone-700 sm:px-5">{a}</td>
                      <td className="px-3.5 py-2.5 sm:px-5">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2">
              These are broad indications, not quotes. Always compare current listings, check recent DLD
              transaction data and ask for the full cost breakdown.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Buying Costs Beyond the Purchase Price</h3>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full min-w-[560px] text-left text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="px-5 py-2.5">Cost</th>
                    <th className="px-5 py-2.5">Typical amount</th>
                    <th className="px-5 py-2.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["DLD transfer fee", "Government fee listed at 4%", "Paid at registration"],
                    ["Agency commission", "Commonly around 2%", "Mainly on secondary sales"],
                    ["Mortgage registration", "Set by DLD, if financing", "Applies only with a mortgage"],
                    ["Valuation and bank fees", "Varies by lender", "Applies only with a mortgage"],
                    ["Service charges", "Per sq ft, per year", "Varies by community and building"],
                    ["Trustee and admin fees", "Varies", "Depends on the transaction"],
                  ].map(([a, b, c], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-5 py-2.5 font-semibold text-stone-700">{a}</td>
                      <td className="px-5 py-2.5">{b}</td>
                      <td className="px-5 py-2.5">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Rental Yields and Investment Strategy
            </h2>
            <p className="mt-1.5">
              One reason investors compare Dubai South properties with other districts is the yield-versus-price
              equation. When purchase prices are lower, even moderate rents can deliver an attractive gross
              return. Demand comes from airport, aviation and logistics employees, staff of companies relocating
              into Dubai South business areas, residents wanting affordable housing with access to Dubai and Abu
              Dhabi, and contract workers seeking mid-term rentals.
            </p>

            <h3 className="font-display mt-4 text-[17px] font-semibold text-gold-dark">Investment Strategies Compared</h3>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full min-w-[560px] text-left text-[13.5px] sm:text-[14px]">
                <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                  <tr>
                    <th className="px-4 py-2.5">Strategy</th>
                    <th className="px-4 py-2.5">How it works</th>
                    <th className="px-4 py-2.5">Suited to</th>
                    <th className="px-4 py-2.5">Key risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {[
                    ["Buy-and-hold rental", "Buy a ready apartment or townhouse and rent it out", "Income-focused investors", "Vacancy, service charges"],
                    ["Off-plan capital growth", "Buy at launch, hold, sell near or after handover", "Growth-focused investors", "Delays, market cycles"],
                    ["End-use plus upside", "Buy a townhouse or villa to live in", "Families, long-term owners", "Higher upfront budget"],
                    ["Portfolio diversification", "Pair a Dubai South studio with assets elsewhere", "Experienced investors", "Spreading capital thinly"],
                  ].map(([a, b, c, d], i) => (
                    <tr key={a} className={i % 2 === 1 ? "bg-stone-50/50" : ""}>
                      <td className="px-4 py-2.5 font-semibold text-stone-700">{a}</td>
                      <td className="px-4 py-2.5">{b}</td>
                      <td className="px-4 py-2.5">{c}</td>
                      <td className="px-4 py-2.5">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2">
              No strategy is risk-free, and past performance does not guarantee future returns.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Lifestyle, Amenities and Connectivity
            </h2>
            <p className="mt-1.5">
              Dubai South is planned as a complete city rather than a collection of buildings. Residents can
              expect green spaces and parks, retail and dining in community centres, schools and clinics as the
              population grows, business districts and free zones, and transport links including major highways,
              the airport and extensions toward Expo City. For Waada specifically, Dubai Marina, Expo City Dubai
              and Mall of the Emirates are described as reachable within 25 to 30 minutes.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              How to Choose the Right Dubai South Property
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Define your goal. Rental income, capital growth or personal use?</li>
              <li>Set a total budget including fees and service charges.</li>
              <li>Research the developer. Check past deliveries, quality and reputation.</li>
              <li>Verify registration. Confirm the project and the seller with the DLD and RERA.</li>
              <li>Understand the payment plan. Know the schedule, milestones and any post-handover terms.</li>
              <li>Visit the area. Drive the route to the airport, nearby highways and amenities.</li>
              <li>Compare options. Look at several communities, including Waada, and unit types before deciding.</li>
              <li>Work with a licensed broker who can provide transaction data and legal guidance.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Final Thoughts
            </h2>
            <p className="mt-1.5">
              Dubai South combines an infrastructure-driven growth story, a diverse product range and entry
              prices that remain attractive compared with Dubai’s established districts. Whether you are drawn to
              Dubai South apartments for sale, a compact studio, a family townhouse in Waada Dubai South, a
              spacious villa or a fresh Dubai South off-plan investment, the key is to buy with clear goals,
              verified information and a realistic view of risk.
            </p>
            <p className="mt-2">
              If you are ready to explore properties for sale in Dubai South, start by shortlisting projects,
              comparing payment plans and speaking to a licensed advisor who can walk you through the current
              market, upcoming launches and the full cost of ownership.
            </p>
          </div>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={COMMUNITY_FAQS} />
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
                  Find answers to the most common questions about Dubai South and Waada, including its location,
                  properties, amenities, investment potential, and payment plans.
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
              className="mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-white/70 px-6 py-2.5 text-center text-[14px] text-white hover:bg-white hover:text-bark sm:w-auto"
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
