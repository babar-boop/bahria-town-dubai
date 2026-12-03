"use client";

import { useState } from "react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FaqSchema from "../components/FaqSchema";
import { CollectionRealEstateSchema } from "../components/RealEstateSchema";
import LeadForm from "../components/LeadForm";
import DetectedPhoneInput from "../components/DetectedPhoneInput";
import { PROPERTY_DETAILS, PROJECT_DETAIL_URL } from "../data";
import { buildWhatsAppUrl } from "../lib/contact";
import { submitLead } from "../lib/submitLead";

const SALE_TABS = ["All", "Apartment", "Villa", "Townhouse"] as const;

const SALE_PROJECTS_BY_TAB: Record<(typeof SALE_TABS)[number], string[]> = {
  All: ["waada", "altura", "altura-2", "cascada", "cascada-2", "raima", "raiha", "rayhan"],
  Apartment: ["waada", "altura", "altura-2", "cascada", "cascada-2"],
  Villa: ["raima", "raiha"],
  Townhouse: ["rayhan"],
};

const COMPARE_PROJECTS = [
  {
    name: "Altura",
    slug: "altura",
    beds: "Studio - 2 Bed",
    size: "400 - 1,277 sq ft",
    price: "From AED 460,000",
    handover: "Q1 2029",
  },
  {
    name: "Cascada",
    slug: "cascada",
    beds: "1 - 3 Bed",
    size: "752 - 1,539 sq ft",
    price: "From AED 1,088,000",
    handover: "Q4 2028 - Q1 2029",
  },
  {
    name: "Rayhan 1",
    slug: "rayhan",
    beds: "3 - 4 Bed Townhouse",
    size: "1,862 - 2,605 sq ft",
    price: "From AED 2,691,000",
    handover: "Q4 2028",
  },
  {
    name: "Raima",
    slug: "raima",
    beds: "4 Bed Villa",
    size: "3,606 sq ft",
    price: "From AED 3,900,000",
    handover: "Q4 2028",
  },
  {
    name: "Raiha",
    slug: "raiha",
    beds: "6 Bed Villa",
    size: "4,564 sq ft",
    price: "From AED 5,909,000",
    handover: "Q4 2028",
  },
];

const WAADA_HIGHLIGHTS = [
  "10 / 55 / 5 / 30 plan, 30% post-handover over 2 years",
  "Freehold, open to buyers of all nationalities",
];

const ABOUT_WAADA_FACTS: {
  label: string;
  value?: string;
  links?: { label: string; href: string }[];
}[] = [
    { label: "Developer", value: "BT Properties" },
    {
      label: "Location",
      links: [{ label: "Dubai South, Dubai", href: "/dubai-south-community" }],
    },
    { label: "Bedrooms", value: "Studio – 6 Bed" },
    { label: "Sizes", value: "400 – 4,564 sq ft" },
    {
      label: "Property types",
      links: [
        { label: "Apartments", href: "/apartments" },
        { label: "Villas", href: "/villas" },
        { label: "& Townhouses", href: "/townhouses" },
      ],
    },
    { label: "Tenure", value: "Freehold – all nationalities" },
    { label: "Handover", value: "Q4 2028 – Q1 2029" },
  ];

const PAYMENT_SEGMENTS = [
  { pct: "10%", label: "On booking", bg: "bg-gold", width: "md:w-[14%]" },
  { pct: "55%", label: "During construction", bg: "bg-bark-deep", width: "md:w-[46%]" },
  { pct: "5%", label: "On handover", bg: "bg-bark-soft", width: "md:w-[13%]" },
  { pct: "30%", label: "Post-handover · 2 years", bg: "bg-gold-dark", width: "md:w-[27%]" },
];

const CONSTRUCTION_MILESTONES = [
  {
    title: "Groundbreaking",
    desc: "Work started on site at Waada, Dubai South, with the groundbreaking in August 2025.",
  },
  {
    title: "Main Contracts",
    desc: "Main construction contracts in place from June 2026, moving the community into its full build phase.",
  },
  {
    title: "Handover",
    desc: "Cascada, Rayhan 1, Raima and Raiha hand over in Q4 2028, with Altura following in Q1 2029.",
  },
];

const LOCATION_DISTANCES = [
  { label: "Al Maktoum International Airport", value: "7 mins" },
  { label: "Expo City Dubai", value: "Nearby" },
  { label: "Sheikh Zayed Road", value: "Direct link" },
  { label: "Emirates Road", value: "Direct link" },
  { label: "Etihad Rail & Jebel Ali Port", value: "Close by" },
];

const WHY_DUBAI_SOUTH = [
  {
    icon: "airport",
    title: "Al Maktoum Airport",
    desc: "Waada sits about 7 minutes from Al Maktoum International Airport, set to become one of the world's largest aviation hubs.",
  },
  {
    icon: "expo",
    title: "Expo City Dubai",
    desc: "The legacy Expo 2020 district is next door, with events, offices and attractions keeping the area active year-round.",
  },
  {
    icon: "escrow",
    title: "Freehold & Escrow Protected",
    desc: "Freehold ownership for all nationalities, with payments held under Dubai's escrow and Oqood registration system.",
  },
  {
    icon: "visa",
    title: "Golden Visa Eligible",
    desc: "Purchases of AED 2 million and above can qualify the buyer for the UAE 10-year Golden Visa.",
  },
  {
    icon: "tax",
    title: "No Annual Property Tax",
    desc: "Dubai charges no annual property tax and no tax on rental income for individual owners.",
  },
  {
    icon: "connected",
    title: "Connected City",
    desc: "Direct links via Sheikh Zayed Road and Emirates Road, with Etihad Rail and Jebel Ali Port close by.",
  },
];

const PROJECTS_FAQS = [
  {
    q: "1. What are the newest projects in Dubai South by BT Properties?",
    a: "The newest projects are Altura, Cascada, Rayhan 1, Raima and Raiha in Waada, Dubai South. Waada Phase 2 is the next new launch and is coming soon.",
  },
  {
    q: "2. What is the launch price for a new project in Dubai South?",
    a: "Launch prices start from AED 460,000 for a studio at Altura. Apartments start from AED 460,000, townhouses from AED 2,691,000 and villas from AED 3,900,000.",
  },
  {
    q: "3. When will the new BT Properties projects be handed over?",
    a: "Handover is planned from Q4 2028 to Q1 2029. Rayhan 1, Raima and Raiha are planned for Q4 2028, and Altura for Q1 2029.",
  },
  {
    q: "4. When is Waada Phase 2 launching?",
    a: "Waada Phase 2 has no announced launch date yet. It is listed as Coming Soon. Register your interest to get the launch update first.",
  },
  {
    q: "5. How do I book a new launch project in Dubai South?",
    a: "Register your interest, request the latest price list for that project, and book with the booking payment. The sales team will confirm the exact payment plan for your unit in writing before booking.",
  },
  {
    q: "6. What is the difference between a new launch and a ready property?",
    a: "A new launch is off-plan, you book before or during construction and pay in instalments, with handover in the future. A ready property is complete and can be used or rented out at once.",
  },
];

function WhyDubaiSouthIcon({ kind }: { kind: string }) {
  const cls = "h-5 w-5 text-gold-dark";
  switch (kind) {
    case "airport":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls}>
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" strokeLinejoin="round" />
        </svg>
      );
    case "expo":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
        </svg>
      );
    case "escrow":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls}>
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "visa":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 10h10M7 14h5" strokeLinecap="round" />
        </svg>
      );
    case "tax":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls}>
          <path d="M4 20h16M7 16V9M12 16V5M17 16v-5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls}>
          <path d="M3 12h4l3-7 4 14 3-7h4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function formatPlanLabel(plan?: string) {
  if (plan === "soon") return "Update Soon";
  return "70/30";
}

export default function ProjectsClient() {
  const [saleTab, setSaleTab] = useState<(typeof SALE_TABS)[number]>("All");
  const [priceForm, setPriceForm] = useState({ name: "", email: "", phone: "", phoneEntered: false });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const visibleSale = SALE_PROJECTS_BY_TAB[saleTab]
    .map((slug) => PROPERTY_DETAILS[slug])
    .filter(Boolean);

  return (
    <main className="bg-white text-ink">
      <CollectionRealEstateSchema
        title="Latest Launches in Dubai South | BT Properties New Projects"
        description="See all new projects in Dubai South by BT Properties — Altura, Cascada, Rayhan 1, Raima, Raiha and Waada Phase 2 coming soon."
        path="/projects"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
        items={SALE_PROJECTS_BY_TAB.All.map((slug) => PROPERTY_DETAILS[slug])
          .filter(Boolean)
          .map((proj) => ({
            name: proj.name,
            path: `/project/${proj.slug}`,
            propertyType: proj.type,
            size: proj.size,
            priceText: proj.from,
            img: proj.hero,
          }))}
      />
      {/* ================================ HERO ================================ */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-masterplan.jpg"
            alt="Aerial view of Waada at Dubai South by BT Properties"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
        </div>

        <SiteHeader
          homePrefix="/"
          onProjectSelect={(key) => {
            if (key) window.location.href = PROJECT_DETAIL_URL[key];
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
          <div className="max-w-4xl">
            <span className="inline-block rounded-full border border-white/30 bg-black/30 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/95 backdrop-blur-sm">
              WAADA &middot; DUBAI SOUTH
            </span>

            <h1 className="mt-5 max-w-4xl font-display text-[40px] leading-[1.08] text-white sm:text-[60px]">
              Latest Launches in{" "}
              <span className="mt-1 block">Dubai South by BT Properties</span>
            </h1>

            <p className="mt-6 text-[15.5px] font-semibold leading-snug text-white sm:text-[17px]">
              Waada, Dubai South, Studio se 6 Bed Villa tak, From{" "}
              <span className="text-[#d4b07c]">AED 460,000</span>.
            </p>

            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/90 sm:text-[16px]">
              See the latest launches, compare launch prices and handover dates, and register for
              the next launch.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects-list"
                className="rounded-full bg-white px-7 py-3 text-[13.5px] font-semibold text-ink shadow-md transition hover:bg-gold-light"
              >
                Explore Projects
              </a>
              <a
                href="#price-list"
                className="rounded-full border border-white/45 bg-black/25 px-7 py-3 text-[13.5px] font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-black/40"
              >
                Get Price List
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ============================ BREADCRUMB ============================ */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <nav className="flex items-center gap-2 text-[14px] text-stone-500" aria-label="Breadcrumb">
          <a href="/" className="flex items-center gap-1.5 hover:text-gold-dark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Home
          </a>
          <span>&gt;</span>
          <span className="text-stone-600">Projects</span>
        </nav>
      </div>

      {/* ======================= OFF-PLAN PROJECTS CARDS ======================= */}
      <section
        id="projects-list"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10"
      >
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2 className="font-display text-[38px] leading-tight sm:text-[46px]">
            Latest New Launches in <span className="text-gold">Dubai South</span>
          </h2>
          <span className="text-[15px] font-medium text-stone-500">
            {visibleSale.length} {visibleSale.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-stone-600">
          Discover the latest new launches in Dubai South by BT Properties, Altura, Cascada,
          Rayhan 1, Raima and Raiha in Waada, Studio to 6-bed modern apartments, townhouses and
          villas, flexible 70/30 payment plans and handover from Q4 2028, to Q1 2029. Be the very
          first to own tomorrow&rsquo;s Dubai South, today.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {SALE_TABS.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setSaleTab(t)}
              className={`cursor-pointer rounded-full px-8 py-2.5 text-[15px] font-medium transition ${saleTab === t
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
                <p className="font-display text-[26px] uppercase leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                  {p.name}
                </p>
                <p className="mt-1 text-[13px] text-white/85">&bull; Dubai South</p>
                <div className="mt-4 flex items-end justify-between border-t border-white/40 pt-4 text-[13px]">
                  <span>
                    <span className="block text-white/75">Plan</span>
                    <strong className="mt-0.5 block text-[16px]">
                      {formatPlanLabel(p.paymentPlan)}
                    </strong>
                  </span>
                  <span>
                    <span className="block text-white/75">Handover</span>
                    <strong className="mt-0.5 block text-[16px]">{p.handover || "TBA"}</strong>
                  </span>
                  <span className="text-right">
                    <span className="block text-white/75">Price</span>
                    <strong className="mt-0.5 block text-[16px]">Ask For Price</strong>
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

      {/* ======================== COMPARE WAADA PROJECTS ======================== */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[36px] leading-tight sm:text-[44px]">
            Compare Waada <span className="text-gold">Projects</span>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-stone-600">
            All five Phase 1 projects side by side: beds, sizes, starting prices and handover, so
            you can shortlist in one look.
          </p>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-stone-200/80 bg-white shadow-sm">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="bg-sand text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-600">
                  <th className="px-6 py-4">Project</th>
                  <th className="px-6 py-4">Beds</th>
                  <th className="px-6 py-4">Size</th>
                  <th className="px-6 py-4">Handover</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-[14.5px] text-stone-700">
                {COMPARE_PROJECTS.map((row) => (
                  <tr key={row.slug} className="transition hover:bg-cream/60">
                    <td className="px-6 py-4 font-semibold text-ink">
                      <a href={`/project/${row.slug}`} className="hover:text-gold-dark">
                        {row.name}
                      </a>
                    </td>
                    <td className="px-6 py-4">{row.beds}</td>
                    <td className="px-6 py-4">{row.size}</td>
                    <td className="px-6 py-4">{row.handover}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ======================= GET THE WAADA PRICE LIST ======================= */}
      <section id="price-list" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-3xl bg-[#191612] px-6 py-10 sm:px-12 sm:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="font-display text-[34px] leading-tight text-white sm:text-[42px]">
                Get the Waada <span className="text-gold">Price List</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
                Latest prices, sizes and handover dates for Altura, Cascada, Rayhan 1, Raima and
                Raiha in one list, straight to your phone.
              </p>
              <ul className="mt-6 space-y-2.5 text-[14.5px] text-white/90">
                {WAADA_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-semibold text-gold">&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={buildWhatsAppUrl({ path: "/projects", itemName: "Waada Price List" })}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1aa34a] px-6 py-3 text-[14px] font-semibold text-white shadow transition hover:bg-[#15873d]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M12.03 2a9.94 9.94 0 00-8.49 15.13L2 22l5.02-1.48A9.95 9.95 0 1012.03 2zm5.8 14.11c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12a17.4 17.4 0 01-1.72-.63c-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.17 1.4z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl bg-white p-6 text-ink shadow-xl sm:p-8">
              <h3 className="text-[19px] font-bold text-ink">Request the price list</h3>
              <form
                className="mt-5 space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!priceForm.name.trim() || !priceForm.email.trim() || !priceForm.phoneEntered || submitting) return;
                  setError("");
                  setSubmitting(true);
                  const result = await submitLead({
                    name: priceForm.name,
                    email: priceForm.email,
                    phone: priceForm.phone,
                    project: "Waada, Dubai South",
                    key_requirement: "Get the Waada Price List",
                    formName: "Projects Page — Get the Waada Price List",
                  });
                  setSubmitting(false);
                  if (!result.ok) {
                    setError(result.error || "Could not submit your request. Please try again.");
                  }
                }}
              >
                <div>
                  <label htmlFor="waada-price-name" className="block text-[13px] font-semibold text-ink">
                    Full Name
                  </label>
                  <input
                    id="waada-price-name"
                    required
                    value={priceForm.name}
                    onChange={(e) => setPriceForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Ahmed Khan"
                    className="mt-1.5 w-full rounded-lg border border-stone-200 px-4 py-3 text-[14px] text-ink placeholder:text-stone-400 outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="waada-price-email" className="block text-[13px] font-semibold text-ink">
                    Email
                  </label>
                  <input
                    id="waada-price-email"
                    required
                    type="email"
                    value={priceForm.email}
                    onChange={(e) => setPriceForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="e.g. ahmed@example.com"
                    className="mt-1.5 w-full rounded-lg border border-stone-200 px-4 py-3 text-[14px] text-ink placeholder:text-stone-400 outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="waada-price-phone" className="block text-[13px] font-semibold text-ink">
                    Contact Number
                  </label>
                  <div className="mt-1.5">
                    <DetectedPhoneInput
                      id="waada-price-phone"
                      value={priceForm.phone}
                      onChange={(phone, phoneEntered) =>
                        setPriceForm((prev) => ({ ...prev, phone, phoneEntered }))
                      }
                    />
                  </div>
                </div>
                {error && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={!priceForm.phoneEntered || submitting}
                  className="w-full cursor-pointer rounded-full bg-gold py-3.5 text-[14px] font-semibold text-white transition hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Get Price List"}
                </button>
              </form>
              <p className="mt-3 text-[12px] leading-relaxed text-stone-500">
                Tap Get Price List and the full Waada price list downloads straight to your device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== ABOUT WAADA, DUBAI SOUTH ====================== */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 sm:pt-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[36px] leading-tight sm:text-[44px]">
              About Waada, <span className="text-gold">Dubai South</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
              Waada is BT Properties&apos; master community in Dubai South, 8 residences across
              apartments, townhouses and villas, planned around green spaces, community facilities
              and everyday retail, minutes from Al Maktoum International Airport and Expo City.
            </p>

            <div className="mt-7 divide-y divide-stone-200 border-b border-stone-200 text-[14.5px]">
              {ABOUT_WAADA_FACTS.map((fact) => (
                <div key={fact.label} className="flex items-center justify-between gap-4 py-3.5">
                  <span className="shrink-0 text-stone-500">{fact.label}</span>
                  <span className="min-w-0 text-right font-semibold text-ink">
                    {fact.links
                      ? fact.links.map((item, idx) => (
                        <span key={item.href}>
                          {idx > 0 && ", "}
                          <a
                            href={item.href}
                            className="underline decoration-gold/60 underline-offset-4 transition hover:text-gold-dark"
                          >
                            {item.label}
                          </a>
                        </span>
                      ))
                      : fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/images/orig-waada-aerial-towers.jpg"
              alt="Aerial view of Waada residences at Dubai South"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================== PAYMENT PLAN 70/30 POST-HANDOVER =================== */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[36px] leading-tight sm:text-[44px]">
            Payment Plan 70/30 with <span className="text-gold">Post-Handover</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-600">
            Waada follow a 10 / 55 / 5 / 30 structure, so 30 percent of the price is spread over
            two years after handover. The exact plan can vary by unit, confirm it for the home you
            choose in writing before booking.
          </p>

          <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl shadow-sm md:flex">
            {PAYMENT_SEGMENTS.map((seg) => (
              <div
                key={seg.pct + seg.label}
                className={`min-w-0 ${seg.bg} ${seg.width} px-4 py-4 text-white lg:px-5`}
              >
                <p className="text-[18px] font-bold leading-tight">{seg.pct}</p>
                <p className="mt-1 text-[12px] text-white/90">{seg.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== CONSTRUCTION UPDATE ======================== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[36px] leading-tight sm:text-[44px]">
            Construction <span className="text-gold">Update</span>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-stone-600">
            Work is already underway at Waada in Dubai South, after groundbreaking and main
            construction contracts, with building now in progress.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CONSTRUCTION_MILESTONES.map((m) => (
              <div
                key={m.title}
                className="rounded-2xl border border-stone-200/90 bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
              >
                <h3 className="text-[17px] font-bold text-ink">{m.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-stone-600">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= LOCATION — DUBAI SOUTH ======================= */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[36px] leading-tight sm:text-[44px]">
              Investor Location:{" "}
              <span className="text-gold">Dubai South, Next to the Airport</span>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-stone-600">
              Waada sits in Dubai South, the 145 sq km city built around Al Maktoum International
              Airport and the former Expo 2020 site, between Dubai and Abu Dhabi.
            </p>

            <div className="mt-7 divide-y divide-stone-200/80 border-b border-stone-200/80 text-[14.5px]">
              {LOCATION_DISTANCES.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4 py-3.5">
                  <span className="min-w-0 text-stone-600">{item.label}</span>
                  <span className="shrink-0 whitespace-nowrap text-right font-semibold text-ink">{item.value}</span>
                </div>
              ))}
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Dubai+South%2C+Dubai%2C+UAE"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded-full border border-stone-200 bg-white px-6 py-2.5 text-[13.5px] font-semibold text-ink shadow-sm transition hover:border-gold hover:text-gold-dark"
            >
              View on Google Maps
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/images/orig-waada-aerial-masterplan.jpg"
              alt="Aerial location view of Waada at Dubai South"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =========================== WHY DUBAI SOUTH ========================== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[36px] leading-tight sm:text-[44px]">
            Why <span className="text-gold">Dubai South</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-600">
            Dubai South is not just a new area, it is a new city being built around the worlds
            largest airport project. For a buyer, that means early entry, lower prices than older
            areas, and growth that is still ahead.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_DUBAI_SOUTH.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sand">
                  <WhyDubaiSouthIcon kind={card.icon} />
                </span>
                <h3 className="mt-4 text-[16px] font-bold text-ink">{card.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-stone-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={PROJECTS_FAQS} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-bark px-6 py-12 sm:px-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image src="/images/about-villa-front.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">
                  FAQS
                </span>
                <h2 className="mt-5 font-display text-[38px] text-white sm:text-[46px]">
                  Frequently asked questions
                </h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  Find answers to common questions about BT Properties projects at Waada in Dubai
                  South, pricing, payment plans and ownership.
                </p>
              </div>
            </div>
            <div className="mt-10 grid items-start gap-4 md:grid-cols-2">
              {[0, 1].map((col) => (
                <div key={col} className="space-y-4">
                  {PROJECTS_FAQS.map((f, i) => ({ ...f, i }))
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
                            <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">
                              {f.q}
                            </span>
                            <span className="shrink-0 text-[20px] leading-none text-gold-dark">
                              {open ? "−" : "+"}
                            </span>
                          </span>
                          {open && (
                            <span className="mt-3 block text-[13.5px] normal-case leading-relaxed tracking-normal text-stone-600">
                              {f.a}
                            </span>
                          )}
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

      {/* ==================== LEAD FORM & DISCLAIMER ========================== */}
      <LeadForm />

      <SiteFooter />
    </main>
  );
}
