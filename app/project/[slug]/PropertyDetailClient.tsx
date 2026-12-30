/* Property detail page — built from the Figma PDF (Properties_Details.pdf,
   18 Nov 2026), same design system as the home / About / Community pages:
   Inria Serif headings, gold #b9976b, bark #7c6b57, cream #faf8f5.
   Route: /properties/[slug]; only Altura has a detail page so far.
   Details are REAL (Babar: "detail asal ayegi"): the PDF's "Altura 2 Dubai
   South" title, "Villa" fact, "Handover Q4 2026", 401–1,289 sq ft range and
   its two conflicting payment plans (10/50/40 and 20/40/40) are replaced
   by the verified data in PROPERTY_DETAILS (Altura at Waada, Apartment,
   400–1,109 sq ft, handover Q1 2029, real 70/30 plan). Its hero was a
   villa render — replaced by Altura's own tower render. The floor-plan
   drawings in the PDF carry a PARTHENIUS watermark, so the floor-plan
   cards use Altura interior renders instead, with real sizes and prices. */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FAQS, DISTRICTS, PAYMENT_PLAN_7030, PROPERTY_DETAILS, PROJECT_DETAIL_URL, getCardPriceLabel } from "../../data";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import FaqSchema from "../../components/FaqSchema";
import { ProjectProductSchema, ProjectRealEstateSchema } from "../../components/RealEstateSchema";
import LeadForm from "../../components/LeadForm";
import AmenityIcon, { AMENITIES } from "../../components/AmenityIcon";
import { getTrakheesiQrBySlug } from "../../lib/trakheesiQr";

const TABS = [
  { key: "overview", label: "Overview", target: "overview" },
  { key: "floor-plan", label: "Floor Plan", target: "floor-plan" },
  { key: "payment-plan", label: "Payment Plan", target: "payment-plan" },
  { key: "amenities", label: "Amenities", target: "amenities" },
  { key: "location", label: "Location", target: "location" },
];

/** Renders a project's key highlights as a semantic bullet list matching the Waada layout. */
function KeyProjectHighlights({ items }: { items: [string, string][] }) {
  return (
    <div>
      <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
        Key Project Highlights
      </h2>
      <ul className="mt-2.5 list-disc space-y-2 pl-6 marker:text-gold">
        {items.map(([label, value]) => (
          <li key={label}>
            <strong className="font-semibold text-stone-700">{label}:</strong> {value}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PropertyDetailClient({
  p,
  h1,
  seoDescription,
}: {
  p: (typeof PROPERTY_DETAILS)[string];
  h1?: string;
  seoDescription?: string;
}) {

  const defaultDistrictIdx = DISTRICTS.findIndex((d) => p.slug.startsWith(d.name.toLowerCase()));
  const [heroImg, setHeroImg] = useState(p.hero);
  const [activeTab, setActiveTab] = useState("overview");
  const [district, setDistrict] = useState(defaultDistrictIdx >= 0 ? defaultDistrictIdx : 0);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [showMoreSizes, setShowMoreSizes] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? [] : [idx]));
  };

  const allFaqs = (p.faqs || FAQS).map((f, idx) => ({ ...f, idx }));
  const faqCol1 = allFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = allFaqs.filter((_, idx) => idx % 2 === 1);
  const shortName = p.shortName || p.name.split(" ")[0];
  const visibleTabs =
    p.slug === "waada-phase-2"
      ? TABS.filter((t) => t.key !== "floor-plan" && t.key !== "payment-plan")
      : p.slug === "waada"
        ? TABS.filter((t) => t.key !== "floor-plan")
        : TABS;
  const paymentPlanTitle = p.paymentPlanTitle || shortName;
  const paymentStages = p.paymentStages || PAYMENT_PLAN_7030;
  const amenitiesList = p.amenities || AMENITIES;
  const trakheesiQr = getTrakheesiQrBySlug(p.slug);

  const goToTab = (key: string, target: string) => {
    setActiveTab(key);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  /* Facts with an empty value are dropped — Waada Phase 2 has no beds,
     size, type or handover announced yet, so it shows no fact rows. */
  const facts = [
    {
      label: p.beds,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
          <path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2M21 18v2M6 10V6h12v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: p.size,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
          <rect x="3" y="7" width="18" height="12" rx="1" />
          <path d="M7 7V5M12 7V5M17 7V5M7 19v-2M12 19v-2M17 19v-2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: p.type,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
          <path d="M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M4 21h16M16 9h3a1 1 0 011 1v11M8 7h2M8 11h2M8 15h2M12 7h0" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: p.handover ? `Off-plan (Handover ${p.handover})` : "",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
        </svg>
      ),
    },
  ].filter((f) => f.label);

  const overviewCells = [
    p.beds ? { top: p.beds.split(" ")[0], bottom: p.beds.split(" ").slice(1).join(" ") || "Beds" } : null,
    p.size ? { top: p.size.split(" ")[0], bottom: "sq ft" } : null,
    p.type ? { top: p.type, bottom: "" } : null,
    p.handover ? { top: "Off-plan", bottom: `Handover ${p.handover}` } : null,
  ].filter((c): c is { top: string; bottom: string } => c !== null);

  return (
    <main className="bg-white text-ink">
      <FaqSchema faqs={p.faqs || FAQS} />
      <ProjectRealEstateSchema
        project={p}
        slug={p.slug}
        h1={h1}
        description={seoDescription || p.overview}
      />
      <ProjectProductSchema project={p} slug={p.slug} />
      <SiteHeader
        homePrefix="/"
        light
        onProjectSelect={(key) => {
          if (key) window.location.href = PROJECT_DETAIL_URL[key];
        }}
      />

      {/* ============================ BREADCRUMB + TITLE ============================ */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8">
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-stone-500 sm:text-[14px]" aria-label="Breadcrumb">
          <a href="/" className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-gold-dark md:min-h-0 md:py-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Home
          </a>
          <span>&gt;</span>
          <a href="/projects" className="inline-flex min-h-[44px] items-center hover:text-gold-dark md:min-h-0 md:py-1">Projects</a>
          <span>&gt;</span>
          <span className="py-1 text-stone-600">{p.name}</span>
        </nav>
        <h1 className="mt-4 font-display text-[32px] leading-tight text-balance text-gold sm:mt-6 sm:text-[48px] lg:text-[56px]">{h1 || p.name}</h1>
        <p className="mt-2 text-[15px] text-stone-500 sm:text-[17px]">{p.location}</p>
      </div>

      {/* ================================ HERO ================================ */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={heroImg}
                alt={`${p.name} — Waada, Dubai South`}
                width={1600}
                height={1000}
                className="aspect-[16/10] w-full object-cover"
                priority
              />
              {trakheesiQr && (
                <a
                  href={trakheesiQr.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${trakheesiQr.label} on DLD Trakheesi`}
                  title={`DLD Verified · ${trakheesiQr.label} (Project #${trakheesiQr.projectNo})`}
                  className="absolute right-3 top-3 z-10 shadow-lg transition hover:scale-105 sm:right-4 sm:top-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={trakheesiQr.src}
                    alt={`${trakheesiQr.label} Trakheesi QR Code`}
                    width={80}
                    height={80}
                    className="h-14 w-14 object-contain sm:h-20 sm:w-20"
                  />
                </a>
              )}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-4">
              {p.gallery.map((g) => (
                <button
                  type="button"
                  key={g.img}
                  onClick={() => setHeroImg(g.img)}
                  aria-label={`View ${g.alt}`}
                  className={`relative cursor-pointer overflow-hidden rounded-lg transition sm:rounded-xl ${heroImg === g.img ? "ring-2 ring-gold" : "opacity-90 hover:opacity-100"
                    }`}
                >
                  <Image src={g.img} alt={g.alt} width={400} height={260} className="aspect-[3/2] w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <span className="inline-block rounded-full bg-bark px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wide text-white">
              {p.status}
            </span>
            {facts.length > 0 && (
              <ul className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-5">
                {facts.map((f) => (
                  <li key={f.label} className="flex items-center gap-3.5 text-[16px] font-medium sm:gap-4 sm:text-[18px]">
                    <span className="shrink-0 text-ink">{f.icon}</span>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 sm:flex sm:flex-wrap">
              <a
                href="#contact"
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-5 py-3 text-center text-[14px] font-semibold text-white shadow hover:bg-gold-dark sm:px-6"
              >
                Register Interest
              </a>
              <a
                href="#contact"
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-ink px-5 py-3 text-center text-[14px] font-semibold text-white shadow hover:bg-black sm:px-6"
              >
                {p.slug === "cascada" ? "Request Brochure" : "Download Brochure"}
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-stone-200 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-6">
              <div className="flex gap-3.5 sm:gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand text-gold-dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                    <path d="M6 3h9l4 4v14H6V3z" strokeLinejoin="round" />
                    <path d="M9 12h7M9 16h7M9 8h3" strokeLinecap="round" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[20px]">
                    {p.slug === "cascada" ? "Request Brochure" : "Download Brochure"}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-stone-500">
                    Get detailed project information, floor plans and payment plans.
                  </p>
                  <a
                    href="#contact"
                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-gold-dark"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M12 4v12M6 10l6 6 6-6M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p.slug === "cascada" ? "Get Brochure" : "Download Now"}
                  </a>
                </div>
              </div>
              <div className="my-6 border-t border-stone-200" />
              <div className="flex gap-3.5 sm:gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand text-gold-dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[20px]">Book a Free Consultation</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-stone-500">
                    Speak to our property experts today and find the best option for you.
                  </p>
                  <a
                    href="#contact"
                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-gold-dark"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
                    </svg>
                    Book an appointment
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================ TABS ================================ */}
      <div className="mt-10 border-y border-stone-200 bg-white sm:mt-14">
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center justify-start gap-1 overflow-x-auto px-4 sm:px-6 md:justify-around">
          {visibleTabs.map((t) => (
            <a
              key={t.key}
              href={`#${t.target}`}
              onClick={() => {
                setActiveTab(t.key);
                document.getElementById(t.target)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`shrink-0 whitespace-nowrap border-b-2 px-3 py-3.5 text-[14.5px] font-medium transition sm:px-4 sm:py-4 sm:text-[16px] md:px-6 md:text-[18px] cursor-pointer ${activeTab === t.key
                ? "border-gold text-gold-dark"
                : "border-transparent text-stone-500 hover:text-ink"
                }`}
            >
              {t.label}
            </a>
          ))}
        </div>
      </div>

      {/* ============================== OVERVIEW ============================== */}
      <section id="overview" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0 rounded-2xl border border-stone-200 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-10">
            <h2 className="font-display text-[28px] sm:text-[36px]">Property Overview</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-stone-600 sm:mt-4">{p.overview}</p>
            {overviewCells.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-stone-200 pt-5 sm:mt-8 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-stone-200 sm:border-t-0 sm:pt-0">
                {overviewCells.map((c) => (
                  <div key={c.top + c.bottom} className="min-w-0 text-left sm:px-4 sm:py-1 sm:first:pl-0">
                    <p className="break-words text-[15px] font-semibold leading-snug sm:text-[16px]">{c.top}</p>
                    {c.bottom && <p className="break-words text-[15px] font-semibold leading-snug sm:text-[16px]">{c.bottom}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="min-w-0 rounded-2xl border border-stone-200 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-8">
            <h3 className="font-display text-[24px] sm:text-[26px]">
              {p.paymentPlan === "soon" ? "Launch status" : "Payment plan"}
            </h3>
            {p.paymentPlan === "soon" ? (
              <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
                Prices and the payment plan for Waada Phase 2 are announcing soon. Register your interest below
                and our team will share the launch details first.
              </p>
            ) : (
              <>
                <p className="mt-1 text-[13.5px] text-stone-500">Flexible payment plan</p>
                <div className="mt-5 divide-y divide-stone-200">
                  {paymentStages.map((r) => (
                    <div key={r.title} className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${r.dot}`} />
                        <p className="text-[14.5px] font-semibold sm:text-[15px]">{r.title}</p>
                      </div>
                      <span className="shrink-0 text-[18px] font-bold text-gold-dark sm:text-[20px]">{r.pct}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        <a
          href="#contact"
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gold px-7 py-3 text-center text-[14px] font-semibold text-white shadow hover:bg-gold-dark sm:w-auto"
        >
          {p.paymentPlan === "soon" ? "Register Interest" : "BT Payment Plan Offer"}
        </a>
      </section>

      {/* ============================ KEY FEATURES ============================ */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <h2 className="font-display text-[30px] leading-tight text-gold sm:text-[44px]">Key Features</h2>
            <ul className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-3.5 text-[15.5px] font-medium sm:gap-4 sm:text-[17px]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-ink text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4 w-4">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={p.featuresImg}
              alt={
                p.slug === "rayhan"
                  ? "Rayhan 1 townhouses at Waada"
                  : p.slug === "raiha"
                    ? "Raiha Villas at Waada villa exterior"
                    : p.slug === "raima"
                      ? "Raima at Waada villa living and dining room"
                      : p.slug === "cascada"
                        ? "Cascada terraced apartment towers and pool courtyard at Waada"
                        : p.slug === "cascada-2"
                          ? "Cascada 2 terraced towers and landscaped courtyard at Waada"
                          : p.slug === "waada-phase-2"
                            ? "Waada community park and green spaces"
                            : `${p.name} residential towers`
              }
              width={1600}
              height={1000}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =========================== PAYMENT PLAN ============================ */}
      {p.paymentPlan !== "soon" && (
        <section id="payment-plan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] sm:rounded-3xl sm:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-[30px] leading-tight sm:text-[44px]">
                {paymentPlanTitle} <span className="text-gold">Payment Plan</span>
              </h2>
              <a href="#contact" className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold px-5 py-2.5 text-[12.5px] font-medium uppercase tracking-wide text-gold-dark hover:bg-gold hover:text-white sm:px-6 sm:text-[13px]">
                {p.slug === "cascada" ? "Request Payment Plan" : "Get Payment Plan"}
              </a>
            </div>
            <div className="mt-6 divide-y divide-stone-200 sm:mt-8">
              {paymentStages.map((r) => (
                <div key={r.title} className="flex items-center justify-between gap-3 py-4 sm:gap-4 sm:py-6">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <span className={`h-3.5 w-3.5 shrink-0 rounded-full sm:h-4 sm:w-4 ${r.dot}`} />
                    <p className="text-[15px] font-bold sm:text-[18px]">{r.title}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className={`inline-block min-w-[72px] rounded-lg px-3 py-2 text-center text-[15px] font-bold sm:min-w-[92px] sm:px-4 sm:py-2.5 sm:text-[18px] ${r.pill}`}>
                      {r.pct}
                    </span>
                    {r.tag && <span className="mt-1.5 block text-[11.5px] text-stone-400 sm:text-[12.5px]">{r.tag}</span>}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12.5px] text-stone-500">
              {p.slug === "cascada-2"
                ? "Phase-2 post-handover payment plan for Cascada 2 at Waada by BT Properties. Instalments vary by building and release; a 4% DLD registration fee applies separately."
                : `Phase-1 launch plan for Waada by BT Properties. Instalments vary by ${
                    p.slug === "raiha" ? "villa type" : "building"
                  } and release; a 4% DLD registration fee applies separately.`}
            </p>
          </div>
        </section>
      )}

      {/* ============================= AMENITIES ============================= */}
      <section id="amenities" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-14 sm:px-6 sm:pb-20">
        <h2 className="font-display text-[30px] leading-tight sm:text-[46px]">
          Amenities &amp; <span className="text-gold">Facilities</span>
        </h2>
        {p.slug === "raima" && (
          <p className="mt-3 max-w-2xl text-[15px] text-stone-600">
            These facilities serve the wider Waada master community and are shared across all districts, rather than being located inside the Raima cluster alone.
          </p>
        )}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {amenitiesList.map((a) => (
            <div
              key={a.name}
              className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white px-4 py-4 shadow-sm sm:px-5 sm:py-5"
            >
              <span className="shrink-0 text-gold-dark">
                <AmenityIcon kind={a.icon} />
              </span>
              <span className="text-[14.5px] font-medium sm:text-[15px]">{a.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ FLOOR PLAN ============================= */}
      {p.slug !== "waada" && p.slug !== "waada-phase-2" && (
      <section id="floor-plan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-14 sm:px-6 sm:pb-20">
        <h2 className="font-display text-[30px] leading-tight sm:text-[46px]">
          {shortName}{" "}
          <span className="text-gold">
            {p.slug === "altura" || p.slug === "rayhan" || p.slug === "raiha" || p.slug === "raima" || p.slug === "cascada" || p.slug === "cascada-2"
              ? "Floor Plans"
              : "Floor Plan"}
          </span>
        </h2>
        {(p.slug === "altura" || p.slug === "rayhan" || p.slug === "raiha" || p.slug === "raima" || p.slug === "cascada" || p.slug === "cascada-2") && (
          <p className="mt-3 max-w-2xl text-[15px] text-stone-600">
            {p.slug === "rayhan"
              ? "Request full 3 and 4-bedroom townhouse floor plan layouts and the current price list via WhatsApp or the enquiry form below — our team will send them directly."
              : p.slug === "raiha"
                ? "Request detailed 4 and 6-bedroom villa floor plan layouts and the current price list via WhatsApp or the enquiry form below — our team will send them directly."
                : p.slug === "raima"
                  ? "Request the detailed 4-bedroom semi-detached villa floor plan layout via WhatsApp or the enquiry form below — our team will send it directly."
                  : p.slug === "cascada"
                    ? "Request full 1, 2 and 3-bedroom Cascada floor plans, price list and brochure via WhatsApp or the enquiry form below — our team will send them directly."
                    : p.slug === "cascada-2"
                      ? "Request full 1, 2 and 3-bedroom Cascada 2 floor plan layouts and the current phase price list via WhatsApp or the enquiry form below — our team will send them directly."
                      : "Request full unit floor plans via WhatsApp or the enquiry form below — our team will send the detailed layouts directly."}
          </p>
        )}
        {p.floorPlans.length === 0 ? (
          <p className="mt-8 max-w-2xl rounded-2xl border border-stone-200 bg-cream p-6 text-[15px] leading-relaxed text-stone-600">
            Floor plans and prices for Waada Phase 2 are announcing soon. Register your interest below and our
            team will share them as soon as the launch opens.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {p.floorPlans.map((f) => (
              <article key={f.name} className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
                <div className="p-4 pb-0">
                  <div className="overflow-hidden rounded-xl">
                    {f.href ? (
                      <a href={f.href} className="block">
                        <Image src={f.img} alt={`${f.name} at ${p.name}`} width={800} height={520} className="aspect-[3/2] w-full object-cover transition duration-300 hover:scale-[1.02]" />
                      </a>
                    ) : (
                      <Image src={f.img} alt={`${f.name} at ${p.name}`} width={800} height={520} className="aspect-[3/2] w-full object-cover" />
                    )}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-display text-[20px]">
                    {f.href ? (
                      <a href={f.href} className="transition hover:text-gold-dark">
                        {f.name}
                      </a>
                    ) : (
                      f.name
                    )}
                  </h3>
                  <div className="mb-4 mt-4 divide-y divide-stone-200 text-[14px]">
                    <div className="flex items-center justify-between gap-3 py-3">
                      <span className="shrink-0 text-stone-500">Property type</span>
                      <strong className="text-right">{f.type || p.type}</strong>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <span className="shrink-0 text-stone-500">Size</span>
                      <span className="max-w-[68%] rounded-2xl bg-sand px-3 py-1 text-right text-[12.5px] font-semibold leading-snug text-gold-dark">{f.size}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <span className="shrink-0 text-stone-500">Price</span>
                      <strong className="text-right text-gold-dark">{getCardPriceLabel(f.name)}</strong>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <span className="shrink-0 text-stone-500">Category</span>
                      <strong className="text-right">Floor layout</strong>
                    </div>
                  </div>
                  <a
                    href={f.href || "#contact"}
                    className="mt-auto flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gold px-4 py-3 text-center text-[14px] font-semibold text-white transition hover:bg-gold-dark"
                  >
                    Get Floor Plans
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      )}

      {/* ========================== INTERACTIVE MAP =========================== */}
      <section id="location" className="relative scroll-mt-24 overflow-hidden bg-bark py-14 sm:py-20">
        <div className="absolute inset-0 opacity-[0.10]">
          <Image src="/images/orig-waada-masterplan-plan.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="max-w-xl font-display text-[30px] leading-tight text-white sm:text-[46px]">
            Find Your District Within The Masterplan
          </h2>
          <div className="mt-8 grid items-start gap-8 sm:mt-10 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
            <div className="min-w-0 overflow-hidden rounded-xl border border-white/20 shadow-xl">
              <Image
                src="/images/community-masterplan.jpg"
                alt={
                  p.slug === "rayhan" || p.slug === "raiha" || p.slug === "raima" || p.slug === "waada-phase-2"
                    ? "Waada masterplan"
                    : `Waada masterplan — ${DISTRICTS[district].name} district`
                }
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
                <a
                  key={d.name}
                  href={d.href}
                  onMouseEnter={() => setDistrict(i)}
                  onFocus={() => setDistrict(i)}
                  onClick={(e) => {
                    if (d.href === `/project/${p.slug}`) {
                      e.preventDefault();
                      setDistrict(i);
                    }
                  }}
                  className={`group flex items-center justify-between border-b border-white/25 py-3.5 text-left transition sm:py-4 ${district === i ? "pl-2" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  <div>
                    <span className="font-display text-[22px] text-white transition group-hover:text-gold-light sm:text-[26px]">{d.name}</span>
                    <span className="mt-1 block text-[12px] uppercase tracking-[0.18em] text-white/75">{d.desc}</span>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 shrink-0 text-white/60 transition group-hover:translate-x-1 group-hover:text-gold-light">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
              <a
                href="#contact"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-7 py-3 text-center text-[14px] font-medium text-bark shadow hover:bg-gold-light sm:mt-8 sm:w-auto"
              >
                Request Location Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {p.slug === "raima" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Raima at Waada is an off-plan villa project in Waada, Dubai South, by BT Properties. Raima at Waada Dubai South offers 4-bedroom semi-detached villas sized at 3,606 sq ft, with handover in Q4 2028. For buyers searching for a 4 bedroom villa Dubai South or villas for sale Dubai South, Raima at Waada combines private outdoor space with a self-sufficient master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raima at Waada Dubai South: Off-Plan Villas in Waada
              </h2>
              <p className="mt-1.5">
                Waada is the master community in Dubai South where Raima at Waada is located. The wider community is built around schools, healthcare, retail, parks and walking and cycling paths, so daily needs are close to home. Raima at Waada is one of the villa options for buyers looking at a 4 bedroom villa in Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Raima by BT Properties is an off-plan villa project, with handover in Q4 2028.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Villas"],
                ["Unit Types", "4 Bedroom semi-detached villas"],
                ["Size", "3,606 sq ft"],
                ["Price", "Ask for Price"],
                ["Handover", "Q4 2028"],
                ["Location", "Waada, Dubai South"],
                ["Payment Plan", "10% on booking, 55% during construction, 5% on handover, 30% post-handover over 2 years"],
                ["Lifestyle", "Families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Raima at Waada sits within the Waada master community in Dubai South. The master plan includes more than 150,000 m² of green space, parks and linear parks, walking and cycling paths, and sports courts. Raima is part of the villa district of Waada, alongside the Altura and Cascada apartment districts and the Rayhan townhome district. A school, nursery, hospital, community mosque, retail centres and a cultural centre serve the wider Waada community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 4 Bedroom Villa
              </h2>
              <p className="mt-1.5">
                For buyers searching for a 4 bedroom villa Dubai South, Raima at Waada offers one villa type in this off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">4 Bedroom Villa at Raima at Waada</h3>
                  <p className="mt-0.5">
                    The 4-bedroom villa at Raima at Waada is a semi-detached home of 3,606 sq ft. It has spacious living and dining areas, a private garden and a terrace, and gives residents access to the community&rsquo;s pools, parks and clubhouse.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Raima at Waada floor plans are available on request. Buyers seeking Raima at Waada floor plans should request the detailed floor plan for their selected unit, as layouts and sizes can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                Raima at Waada pricing, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Raima at Waada booking is processed through the BT Properties sales team, and the price and the Raima at Waada payment plan for the selected unit should be confirmed in writing before booking. A 4% DLD registration fee applies separately.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Raima at Waada is an off-plan project with handover in Q4 2028. Buyers should secure a documented handover schedule at the point of booking and confirm exact completion dates in writing with BT Properties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raima at Waada Location in Dubai South
              </h2>
              <p className="mt-1.5">
                Raima at Waada is located in Waada, Dubai South, close to Al Maktoum International Airport and Expo City Dubai.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: 10 minutes</li>
                  <li>Expo City Dubai: 15 minutes</li>
                  <li>Dubai Marina: 25 minutes</li>
                  <li>Palm Jumeirah: 30 minutes</li>
                  <li>Downtown Dubai: 35 minutes</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "altura-2" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Altura 2 at Waada is an off-plan apartment tower in Waada, Dubai South, by BT Holdings. It is also searched as Altura 2 by BT Properties and Altura Phase 2. Altura 2 Waada Dubai South offers studio to 2-bedroom apartments, sized 745 to 1,252 sq ft, with handover in Q1 2029. The Altura 2 at Dubai South price starts from AED 899,000. For buyers searching for off plan apartments Dubai South, a 1 bedroom apartment Dubai South or a 2 bedroom apartment Dubai South, Altura 2 at Waada combines contemporary design with a flexible post-handover payment plan.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Altura 2 at Waada Dubai South: Off-Plan Apartments in Waada
              </h2>
              <p className="mt-1.5">
                Waada Dubai South is the master community where Altura 2 at Waada is located, within the Waada by Bahria Town development. Altura 2 is the second phase of the Altura development and is designed with clean geometric lines and a facade that responds to the growing Dubai South skyline. Each home is planned to make the most of natural light, airflow and open space, with large windows and balconies that connect the interiors with the outdoors. It is one of the off-plan apartment options for buyers looking at a studio, 1 bedroom or 2 bedroom apartment in Dubai South, designed for professionals, couples, families and investors.
              </p>
              <p className="mt-2">
                Altura 2 by BT Holdings is an off-plan apartment project, with handover in Q1 2029. The Altura 2 at Dubai South price starts from AED 899,000.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Holdings (BT Properties)"],
                ["Property Type", "Apartments"],
                ["Unit Types", "Studio, 1 Bedroom and 2 Bedroom apartments"],
                ["Size", "745-1,252 sq ft"],
                ["Handover", "Q1 2029"],
                ["Location", "Waada, Dubai South"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% post-handover over 24 months"],
                ["Lifestyle", "Professionals, families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Altura 2 at Waada sits within the Waada by Bahria Town master community in Dubai South. The master plan focuses on open spaces, walkable routes and an orderly layout, with residential areas balanced by recreational and social spaces. Green areas, efficient movement and easy access to shared facilities are built into the plan, so residents get a sense of community without losing privacy.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: Studio, 1 and 2 Bedroom Apartments
              </h2>
              <p className="mt-1.5">
                For buyers searching for a studio, a 1 bedroom apartment Dubai South or a 2 bedroom apartment Dubai South, Altura 2 at Waada offers three apartment types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">Studio Apartment at Altura 2 at Waada</h3>
                  <p className="mt-0.5">
                    The studio apartment at Altura 2 is the compact option in the project, designed with an efficient layout and quality finishes. Size and price: Update soon.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">1 Bedroom Apartment at Altura 2 at Waada</h3>
                  <p className="mt-0.5">
                    The 1-bedroom apartments at Altura 2 start from 745 sq ft, with a separate bedroom, a spacious living area and large windows. Price: Update soon.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">2 Bedroom Apartment at Altura 2 at Waada</h3>
                  <p className="mt-0.5">
                    The 2-bedroom apartments at Altura 2 are sized up to 1,252 sq ft, with room for couples and families and balconies in select layouts. Price: Update soon.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Altura 2 at Dubai South floor plans are available by layout type. Buyers seeking Altura 2 at Dubai South floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Altura 2 at Dubai South price starts from AED 899,000. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                An Altura 2 at Waada booking is processed through the developer’s sales team, and the price and the Altura 2 at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit and floor in writing, as prices can vary by unit, view and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Altura 2 at Waada is an off-plan project, and the Altura 2 at Dubai South handover date is Q1 2029. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Altura 2 Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Altura 2 at Waada is located in Waada Dubai South, in the Waada by Bahria Town master community. The site is close to major road networks, with easy access to business areas, recreational centers and essential services.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: 7 minutes</li>
                  <li>Expo City Dubai: 10 minutes</li>
                  <li>Dubai Marina: 25-30 minutes</li>
                  <li>Palm Jumeirah: 30-35 minutes</li>
                  <li>Downtown Dubai: 35-40 minutes</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "cascada" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Discover Cascada 1 at Waada at Dubai South by BT Properties. Explore the Cascada 1 floor plan options, with 1, 2 and 3-bedroom apartments. The expected Cascada 1 completion date is Q4 2028. Contact us today for prices and availability.
              </p>
              <p className="mt-2">
                Cascada at Waada is a 16-floor off-plan apartment tower in Waada, Dubai South, by BT Properties. Cascada Waada Dubai South offers 1 to 3-bedroom apartments, sized 760 to 2,812 sq ft, with handover in Q4 2028. The Cascada at Dubai South price starts from AED 1,088,000. For buyers searching for a 1 bedroom apartment Dubai South or a 2 bedroom apartment Dubai South, Cascada at Waada combines a cascading, greenery-focused design with the amenities of an integrated master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Cascada at Waada Dubai South: Off-Plan Apartments in Waada
              </h2>
              <p className="mt-1.5">
                Waada is the master community inside the Dubai South district where Cascada at Waada is located. The tower sits just past the main community gate, giving residents easy access to the city while keeping a calm, suburban feel. Cascada at Waada is one of the off-plan apartment options for buyers looking at a 1 bedroom apartment in Dubai South or a 2 bedroom apartment in Dubai South, designed for professionals, families and investors.
              </p>
              <p className="mt-2">
                Cascada by BT Properties is an off-plan apartment project, with handover in Q4 2028. The Cascada at Dubai South price starts from AED 1,088,000, which makes the 1-bedroom apartment the entry point into the project.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Apartments"],
                ["Unit Types", "1 Bedroom, 2 Bedroom and 3 Bedroom apartments"],
                ["Size", "760-2,812 sq ft"],
                ["Number of Floors", "16"],
                ["Handover", "Q4 2028 (October 2028)"],
                ["Location", "Waada, Dubai South"],
                ["Ownership", "Freehold"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% on handover"],
                ["Lifestyle", "Professionals, families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Cascada at Waada sits within the Waada master community inside the Dubai South district. It is a single-building, 16-floor mid-rise development with a cascading architectural style, landscaped outdoor areas and resort-style amenities. The tower is designed to balance accessibility with privacy, making it suitable for families, professionals and investors looking at one of Dubai’s fast-growing southern districts.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 1, 2 and 3 Bedroom Apartments
              </h2>
              <p className="mt-1.5">
                For buyers searching for a 1 bedroom apartment Dubai South, a 2 bedroom apartment Dubai South, or a larger family home, Cascada at Waada offers three apartment types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">1 Bedroom Apartment at Cascada at Waada</h3>
                  <p className="mt-0.5">
                    The 1-bedroom apartment at Cascada at Waada is sized at 760 sq ft, with prices from AED 1,088,000. It is the entry-level apartment type at Cascada, with an efficient layout, a spacious living area and floor-to-ceiling windows.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">2 Bedroom Apartment at Cascada at Waada</h3>
                  <p className="mt-0.5">
                    The 2-bedroom apartments at Cascada at Waada range from 1,084 to 1,753 sq ft, with prices from AED 1,503,000. Layouts come in several types, with generous living space and premium finishes.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Apartment at Cascada at Waada</h3>
                  <p className="mt-0.5">
                    The 3-bedroom apartments at Cascada at Waada range from 1,534 to 2,812 sq ft, with prices from AED 2,108,000. These are the largest homes in the project, suited to growing families.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                The current Cascada price list and brochure are shared on request. Send an enquiry and the sales team will send the prices, floor plans and the payment plan for the unit type you choose.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Cascada at Dubai South price starts from AED 1,088,000 for a 1-bedroom apartment, with 2-bedroom apartments from AED 1,503,000 and 3-bedroom apartments from AED 2,108,000. Prices, availability and purchase conditions may change frequently, so the latest price and unit availability should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Cascada at Waada booking is processed through the BT Properties sales team, and the price and the Cascada at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit and floor in writing, as prices can vary by unit, view and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Cascada at Waada is an off-plan project, and the Cascada at Dubai South handover date is Q4 2028. Expected completion is 31 October 2028. Booking was expected from 1 November 2025 and construction started on 2 November 2025. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with BT Properties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Cascada Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Cascada at Waada is located inside the Dubai South district within the Waada master community, just past the main community gate. The location gives access to business hubs, leisure destinations, schools and healthcare facilities.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: 10 minutes</li>
                  <li>Dubai Marina: 25 minutes</li>
                  <li>Palm Jumeirah: 30 minutes</li>
                  <li>Downtown Dubai: 35 minutes</li>
                  <li>Dubai International Airport: 45 minutes</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "cascada-2" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Cascada 2 at Waada is the second residential phase of Cascada in Waada, Dubai South, developed by BT Properties. Built around a post-handover payment structure (30% over 24 months after completion) and targeting handover in March 2029, Cascada 2 offers 1, 2 and 3-bedroom apartments ranging from 760 to 2,812 sq ft. Pricing is issued by release — contact the BT Properties sales team to receive the current phase price list.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Cascada 2 at Waada: Second Phase Apartments with Post-Handover Terms
              </h2>
              <p className="mt-1.5">
                Designed as the follow-up release to Cascada, Cascada 2 expands apartment living near the commercial and park spine of Waada in Dubai South. Buyers who prefer spreading 30% of the purchase price over two years after handover find Cascada 2 distinct from Phase 1&rsquo;s handover-completion schedule.
              </p>
              <p className="mt-2">
                Planned with contemporary layouts, underground utilities, solar street lighting and walkable retail along the community entrance, Cascada 2 suits end users planning a 2029 move-in as well as investors targeting Dubai South&rsquo;s aviation and Expo corridor.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Apartments (Phase 2)"],
                ["Unit Types", "1 Bedroom, 2 Bedroom and 3 Bedroom apartments"],
                ["Size", "760-2,812 sq ft"],
                ["Price", "Ask for Price"],
                ["Handover", "March 2029"],
                ["Location", "Waada, Dubai South"],
                ["Ownership", "Freehold"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% post-handover over 24 months"],
                ["Lifestyle", "Professionals, families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Infrastructure
              </h2>
              <p className="mt-1.5">
                Within the Waada masterplan in Dubai South, Cascada 2 sits beside green parklands, jogging and cycling loops, and a retail strip near the entrance gate. The phase benefits from gated access, underground power, 24-hour water supply, solar street lighting, indoor parking and dedicated resident clubhouse facilities including a spa, sauna and infinity pool.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Mix: 1, 2 and 3 Bedroom Apartments
              </h2>
              <p className="mt-1.5">
                Cascada 2 spans 1, 2 and 3-bedroom apartments from 760 to 2,812 sq ft across Phase 2 releases.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">1 Bedroom Apartment at Cascada 2</h3>
                  <p className="mt-0.5">
                    Entry-level 1-bedroom residences begin from 760 sq ft, featuring open living spaces, fitted kitchens and private balconies. Prices for Cascada 2 are released by phase. Send an enquiry and the sales team will share the current price list for the apartment type you choose.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">2 Bedroom Apartment at Cascada 2</h3>
                  <p className="mt-0.5">
                    Two-bedroom layouts provide spacious living areas, en-suite bedrooms and modern finishes tailored for couples and small families. Prices for Cascada 2 are released by phase. Send an enquiry and the sales team will share the current price list for the apartment type you choose.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Apartment at Cascada 2</h3>
                  <p className="mt-0.5">
                    Three-bedroom residences reach up to 2,812 sq ft, offering expansive family living rooms, maid&rsquo;s quarters in select layouts and wide terraces. Prices for Cascada 2 are released by phase. Send an enquiry and the sales team will share the current price list for the apartment type you choose.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Floor plan drawings and unit-level measurements are shared alongside the active phase inventory sheet on request.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Phase Pricing and Post-Handover Booking
              </h2>
              <p className="mt-1.5">
                Prices for Cascada 2 are released by phase. Send an enquiry and the sales team will share the current price list for the apartment type you choose.
              </p>
              <p className="mt-2">
                Reservations are processed through the BT Properties sales team on the 10/60/30 post-handover structure (10% on booking, 60% during construction and 30% over 24 months post-handover). A 4% DLD registration fee applies separately, and unit price and payment schedule are confirmed in writing before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                March 2029 Handover Timeline
              </h2>
              <p className="mt-1.5">
                Cascada 2 at Waada is an off-plan phase with expected completion and handover in March 2029, followed by the 24-month post-handover instalment period. Buyers should confirm the written delivery schedule for their chosen unit with BT Properties at booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Location and Connectivity in Dubai South
              </h2>
              <p className="mt-1.5">
                Situated inside Waada in Dubai South, Cascada 2 connects directly to Emirates Road and Sheikh Mohammed bin Zayed Road for fast commutes across Dubai.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: 10 minutes</li>
                  <li>Expo City Dubai: 15 minutes</li>
                  <li>Dubai Marina: 25 minutes</li>
                  <li>Palm Jumeirah: 30 minutes</li>
                  <li>Downtown Dubai: 35 minutes</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Compare Cascada 2 With Other Waada Homes
              </h2>
              <p className="mt-1.5">
                Start with the full{" "}
                <Link
                  href="/project/waada"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada by BT Properties
                </Link>{" "}
                community, then compare{" "}
                <Link
                  href="/project/cascada"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Cascada Phase 1 at Waada
                </Link>{" "}
                with Cascada 2 on size, handover and payment terms. Buyers who want every tower in
                one place can browse{" "}
                <Link
                  href="/apartments"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  apartments for sale in Dubai South
                </Link>{" "}
                before choosing a floor plan.
              </p>
              <p className="mt-3">
                Check the current{" "}
                <Link
                  href="/prices"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada price list
                </Link>{" "}
                and the{" "}
                <Link
                  href="/payment-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada payment plan
                </Link>{" "}
                in writing for your exact unit. The{" "}
                <Link
                  href="/master-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada master plan
                </Link>{" "}
                shows where Cascada sits inside the community, and the{" "}
                <Link
                  href="/properties"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  properties for sale by BT Properties
                </Link>{" "}
                page lists the homes open for enquiry today.
              </p>
            </div>
          </div>
        ) : p.slug === "rayhan" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Rayhan 1 at Waada is an off-plan townhouse project in Waada, Dubai South, by BT Properties. Rayhan 1 Waada Dubai South comprises 730 townhouses (506 three-bedroom and 224 four-bedroom residences), sized 2,731 to 2,943 sq ft, with handover in Q4 2028. The Rayhan 1 at Dubai South launch price started from AED 2,700,000, with current pricing available on request. For buyers searching for townhouses for sale Dubai South, a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada combines spacious family layouts with a green, walkable master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 at Waada Dubai South: Off-Plan Townhouses in Waada
              </h2>
              <p className="mt-1.5">
                Waada Dubai South is the master community where Rayhan 1 at Waada is located. Rayhan 1 is a townhouse cluster close to Al Maktoum International Airport and Expo City Dubai, designed around landscaped greenery and shared community spaces. It is one of the options for buyers looking at townhouses for sale Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Rayhan 1 by BT Properties is an off-plan townhouse project, with handover in Q4 2028. The Rayhan 1 at Dubai South price started from AED 2,700,000 at launch for a 3-bedroom townhouse, making the 3-bedroom layout the entry point into the project.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Townhouses"],
                ["Townhouses", "730 (506 three bedroom and 224 four bedroom)"],
                ["Unit Types", "3 Bedroom and 4 Bedroom townhouses"],
                ["Size", "2,731-2,943 sq ft"],
                ["Handover", "Q4 2028"],
                ["Location", "Waada, Dubai South"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% on handover"],
                ["Lifestyle", "Families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                DLD Registration and Escrow Details
              </h2>
              <p className="mt-1.5">
                Rayhan 1 is registered with the Dubai Land Department as project number 3730. Construction started in November 2025, payments are held in the project escrow account with Commercial Bank of Dubai, and the planned completion in the register is 31 October 2028.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada sits within the Waada master community in Dubai South. The master plan includes more than 10 km of pedestrian, cycling and jogging networks and over 150,000 m² of open green spaces. Rayhan 1 is planned alongside Cascada, Altura and Raiha, with a school and nursery and a community cultural center nearby. The townhouses are arranged in clusters, with Mediterranean-inspired landscaping and a focus on privacy and community living.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 3 and 4 Bedroom Townhouses
              </h2>
              <p className="mt-1.5">
                For buyers searching for a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada offers two townhouse types in one off-plan project across 730 residences (506 three-bedroom and 224 four-bedroom townhouses).
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 3-bedroom townhouse at Rayhan 1 is sized at 2,731 sq ft, with launch prices from AED 2,700,000. These are mid-units within the cluster, with a maid’s room, and are well suited to families and first-home buyers.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">4 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 4-bedroom townhouses at Rayhan 1 are sized at 2,934 to 2,943 sq ft, with a maid’s room. They are positioned at the end of each cluster, which gives them extra privacy and openness. Four bedroom townhouse prices are shared with the current price list on request.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Rayhan 1 at Dubai South floor plans are listed by townhouse type and size. Buyers seeking Rayhan 1 at Dubai South floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Rayhan 1 at Dubai South launch price started from AED 2,700,000 for a 3-bedroom townhouse, with prices ranging up to around AED 3,600,000 across the project. Four bedroom townhouse prices are shared with the current price list on request. Prices, availability and purchase conditions change frequently, so the latest price list and unit availability should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Rayhan 1 at Waada booking is processed through the BT Properties sales team, and the price and the Rayhan 1 at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit in writing, as prices can vary by unit, cluster position and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is an off-plan project, and the Rayhan 1 at Dubai South handover window is Q4 2028. According to the Dubai Land Department register (project number 3730), construction started in November 2025 with planned completion on 31 October 2028. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with BT Properties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is located in Waada, Dubai South, a few minutes from Al Maktoum International Airport and Expo City Dubai.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport — 10 minutes</li>
                  <li>Expo City Dubai — 15 minutes</li>
                  <li>Dubai Marina — 25 minutes</li>
                  <li>Palm Jumeirah — 30 minutes</li>
                  <li>Downtown Dubai — 35 minutes</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Compare Rayhan 1 With Other Waada Homes
              </h2>
              <p className="mt-1.5">
                Rayhan 1 is the townhouse cluster inside the wider{" "}
                <Link
                  href="/project/waada"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada project in Dubai South
                </Link>
                . Families who want a townhouse can compare every available layout on the{" "}
                <Link
                  href="/townhouses"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  townhouses for sale in Dubai South
                </Link>{" "}
                page, while buyers who are still deciding between an apartment, townhouse and villa
                can see all homes on the{" "}
                <Link
                  href="/properties"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  properties for sale by BT Properties
                </Link>{" "}
                page.
              </p>
              <p className="mt-3">
                Before you book, check the current{" "}
                <Link
                  href="/prices"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada prices
                </Link>
                , read the{" "}
                <Link
                  href="/payment-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada payment plan
                </Link>{" "}
                for your exact unit in writing, and see the{" "}
                <Link
                  href="/master-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada master plan
                </Link>{" "}
                to understand where Rayhan 1 sits inside the community. If an apartment suits your
                budget better, compare{" "}
                <Link
                  href="/project/cascada-2"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Cascada 2 at Waada
                </Link>{" "}
                as well.
              </p>
            </div>
          </div>
        ) : p.slug === "raiha" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Raiha Villas at Waada is an exclusive 4 and 6-bedroom villa-only enclave in Waada, Dubai South, developed by BT Properties. Unlike clusters limited to 4-bedroom homes, Raiha offers both 4-bedroom semi-detached villas and 6-bedroom standalone residences sized from 3,638 to 5,053 sq ft, with handover in Q4 2028 and 4-bedroom prices starting from AED 4,900,000. For buyers searching for villas for sale Dubai South, Raiha Villas Dubai South combines a dedicated villa enclave with the wider Waada master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas at Waada: Off-Plan Villas in Dubai South
              </h2>
              <p className="mt-1.5">
                Waada is the master community in Dubai South where Raiha Villas is located. Raiha is positioned near Waada’s main retail center, central park, school and hospital. Offering both 4-bedroom and 6-bedroom villas in Dubai South, Raiha is designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Raiha by BT Properties is an off-plan villa project, with handover in Q4 2028. The Raiha at Dubai South price starts from AED 4,900,000, which makes the 4-bedroom villa the entry point into the project.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Villas"],
                ["Unit Types", "4 Bedroom and 6 Bedroom villas"],
                ["Size", "3,638-5,053 sq ft"],
                ["Handover", "Q4 2028"],
                ["Location", "Waada, Dubai South"],
                ["Ownership", "Freehold"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% on handover"],
                ["Lifestyle", "Families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Raiha Villas sits within the Waada master community in Dubai South. It is a 4 and 6-bedroom villa-only residential enclave within Waada, a master-planned community. The location gives access to major highways and nearby landmarks, so residents get a quiet setting without losing connectivity.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 4 and 6 Bedroom Villas
              </h2>
              <p className="mt-1.5">
                For buyers searching for villas for sale Dubai South, Raiha Villas at Waada offers two villa types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">4 Bedroom Villa at Raiha Villas</h3>
                  <p className="mt-0.5">
                    The 4-bedroom villa starts from 3,638 sq ft, with prices from AED 4,900,000. These are semi-detached villas in the Raiha cluster of Waada. Detailed layout specifications are available on request.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">6 Bedroom Villa at Raiha Villas</h3>
                  <p className="mt-0.5">
                    The 6-bedroom villas are stand-alone homes of around 5,053 sq ft with a maid’s room. Six bedroom villa prices are shared with the current price list on request.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Raiha at Dubai South floor plans are available by villa type. Buyers seeking Raiha at Dubai South floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Raiha at Dubai South price starts from AED 4,900,000 for a 4-bedroom villa. Six bedroom villa prices are shared with the current price list on request. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Raiha Villas booking is processed through the BT Properties sales team, and the price and the Raiha at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Raiha Villas is an off-plan project, and the Raiha at Dubai South handover date is Q4 2028. Buyers should secure a documented handover schedule at the point of booking and confirm exact milestone and completion dates in writing with BT Properties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas Dubai South Location
              </h2>
              <p className="mt-1.5">
                Raiha Villas is located in Waada, Dubai South.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Waada Retail Centre — within the community</li>
                  <li>Waada Central Park — within the community</li>
                  <li>School and Hospital — within the community</li>
                  <li>Al Maktoum International Airport — 10 minutes</li>
                  <li>Expo City Dubai — 15 minutes</li>
                  <li>Dubai Marina — 25 minutes</li>
                  <li>Downtown Dubai — 35 minutes</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Compare Raiha Villas With Other Waada Homes
              </h2>
              <p className="mt-1.5">
                Raiha is the villa only cluster inside the wider{" "}
                <Link
                  href="/project/waada"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada project in Dubai South
                </Link>
                . Families comparing a four bedroom semi detached villa with a six bedroom
                standalone home can see every available layout on the{" "}
                <Link
                  href="/villas"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  villas for sale in Dubai South
                </Link>{" "}
                page, while buyers still choosing between an apartment, townhouse and villa can
                compare all homes on the{" "}
                <Link
                  href="/properties"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  properties for sale by BT Properties
                </Link>{" "}
                page.
              </p>
              <p className="mt-3">
                Before you book, check the current{" "}
                <Link
                  href="/prices"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada prices
                </Link>
                , read the{" "}
                <Link
                  href="/payment-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada payment plan
                </Link>{" "}
                for your exact villa in writing, and see the{" "}
                <Link
                  href="/master-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada master plan
                </Link>{" "}
                to understand where Raiha sits inside the community. If a smaller villa suits your
                family better, compare{" "}
                <Link
                  href="/project/raima"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Raima villas at Waada
                </Link>{" "}
                as well, or look at{" "}
                <Link
                  href="/project/rayhan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Rayhan 1 townhouses at Waada
                </Link>{" "}
                for a lower entry point.
              </p>
            </div>
          </div>
        ) : p.slug === "rayhan" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Rayhan 1 at Waada is an off-plan townhouse project in Waada, Dubai South, by BT Properties. Rayhan 1 Waada Dubai South comprises 730 townhouses (506 three-bedroom and 224 four-bedroom residences), sized 2,731 to 2,943 sq ft, with handover in Q4 2028. The Rayhan 1 at Dubai South launch price started from AED 2,700,000, with current pricing available on request. For buyers searching for townhouses for sale Dubai South, a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada combines spacious family layouts with a green, walkable master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 at Waada Dubai South: Off-Plan Townhouses in Waada
              </h2>
              <p className="mt-1.5">
                Waada Dubai South is the master community where Rayhan 1 at Waada is located. Rayhan 1 is a townhouse cluster close to Al Maktoum International Airport and Expo City Dubai, designed around landscaped greenery and shared community spaces. It is one of the options for buyers looking at townhouses for sale Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Rayhan 1 by BT Properties is an off-plan townhouse project, with handover in Q4 2028. The Rayhan 1 at Dubai South price started from AED 2,700,000 at launch for a 3-bedroom townhouse, making the 3-bedroom layout the entry point into the project.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Townhouses"],
                ["Townhouses", "730 (506 three bedroom and 224 four bedroom)"],
                ["Unit Types", "3 Bedroom and 4 Bedroom townhouses"],
                ["Size", "2,731-2,943 sq ft"],
                ["Handover", "Q4 2028"],
                ["Location", "Waada, Dubai South"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% on handover"],
                ["Lifestyle", "Families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                DLD Registration and Escrow Details
              </h2>
              <p className="mt-1.5">
                Rayhan 1 is registered with the Dubai Land Department as project number 3730. Construction started in November 2025, payments are held in the project escrow account with Commercial Bank of Dubai, and the planned completion in the register is 31 October 2028.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada sits within the Waada master community in Dubai South. The master plan includes more than 10 km of pedestrian, cycling and jogging networks and over 150,000 m² of open green spaces. Rayhan 1 is planned alongside Cascada, Altura and Raiha, with a school and nursery and a community cultural center nearby. The townhouses are arranged in clusters, with Mediterranean-inspired landscaping and a focus on privacy and community living.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 3 and 4 Bedroom Townhouses
              </h2>
              <p className="mt-1.5">
                For buyers searching for a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada offers two townhouse types in one off-plan project across 730 residences (506 three-bedroom and 224 four-bedroom townhouses).
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 3-bedroom townhouse at Rayhan 1 is sized at 2,731 sq ft, with launch prices from AED 2,700,000. These are mid-units within the cluster, with a maid’s room, and are well suited to families and first-home buyers.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">4 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 4-bedroom townhouses at Rayhan 1 are sized at 2,934 to 2,943 sq ft, with a maid’s room. They are positioned at the end of each cluster, which gives them extra privacy and openness. Four bedroom townhouse prices are shared with the current price list on request.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Rayhan 1 at Dubai South floor plans are listed by townhouse type and size. Buyers seeking Rayhan 1 at Dubai South floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Rayhan 1 at Dubai South launch price started from AED 2,700,000 for a 3-bedroom townhouse, with prices ranging up to around AED 3,600,000 across the project. Four bedroom townhouse prices are shared with the current price list on request. Prices, availability and purchase conditions change frequently, so the latest price list and unit availability should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Rayhan 1 at Waada booking is processed through the BT Properties sales team, and the price and the Rayhan 1 at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit in writing, as prices can vary by unit, cluster position and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is an off-plan project, and the Rayhan 1 at Dubai South handover window is Q4 2028. According to the Dubai Land Department register (project number 3730), construction started in November 2025 with planned completion on 31 October 2028. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with BT Properties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is located in Waada, Dubai South, a few minutes from Al Maktoum International Airport and Expo City Dubai.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport — 10 minutes</li>
                  <li>Expo City Dubai — 15 minutes</li>
                  <li>Dubai Marina — 25 minutes</li>
                  <li>Palm Jumeirah — 30 minutes</li>
                  <li>Downtown Dubai — 35 minutes</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Compare Rayhan 1 With Other Waada Homes
              </h2>
              <p className="mt-1.5">
                Rayhan 1 is the townhouse cluster inside the wider{" "}
                <Link
                  href="/project/waada"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada project in Dubai South
                </Link>
                . Families who want a townhouse can compare every available layout on the{" "}
                <Link
                  href="/townhouses"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  townhouses for sale in Dubai South
                </Link>{" "}
                page, while buyers who are still deciding between an apartment, townhouse and villa
                can see all homes on the{" "}
                <Link
                  href="/properties"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  properties for sale by BT Properties
                </Link>{" "}
                page.
              </p>
              <p className="mt-3">
                Before you book, check the current{" "}
                <Link
                  href="/prices"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada prices
                </Link>
                , read the{" "}
                <Link
                  href="/payment-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada payment plan
                </Link>{" "}
                for your exact unit in writing, and see the{" "}
                <Link
                  href="/master-plan"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Waada master plan
                </Link>{" "}
                to understand where Rayhan 1 sits inside the community. If an apartment suits your
                budget better, compare{" "}
                <Link
                  href="/project/cascada-2"
                  className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
                >
                  Cascada 2 at Waada
                </Link>{" "}
                as well.
              </p>
            </div>
          </div>
        ) : p.slug === "raiha" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Raiha Villas at Waada is an exclusive 4 and 6-bedroom villa-only enclave in Waada, Dubai South, developed by BT Properties. Unlike clusters limited to 4-bedroom homes, Raiha offers both 4-bedroom semi-detached villas and 6-bedroom standalone residences sized from 3,638 to 5,053 sq ft, with handover in Q4 2028 and 4-bedroom prices starting from AED 4,900,000. For buyers searching for villas for sale Dubai South, Raiha Villas Dubai South combines a dedicated villa enclave with the wider Waada master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas at Waada: Off-Plan Villas in Dubai South
              </h2>
              <p className="mt-1.5">
                Waada is the master community in Dubai South where Raiha Villas is located. Raiha is positioned near Waada’s main retail center, central park, school and hospital. Offering both 4-bedroom and 6-bedroom villas in Dubai South, Raiha is designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Raiha by BT Properties is an off-plan villa project, with handover in Q4 2028. The Raiha at Dubai South price starts from AED 4,900,000, which makes the 4-bedroom villa the entry point into the project.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Villas"],
                ["Unit Types", "4 Bedroom and 6 Bedroom villas"],
                ["Size", "3,638-5,053 sq ft"],
                ["Handover", "Q4 2028"],
                ["Location", "Waada, Dubai South"],
                ["Ownership", "Freehold"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% on handover"],
                ["Lifestyle", "Families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Raiha Villas sits within the Waada master community in Dubai South. It is a 4 and 6-bedroom villa-only residential enclave within Waada, a master-planned community. The location gives access to major highways and nearby landmarks, so residents get a quiet setting without losing connectivity.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 4 and 6 Bedroom Villas
              </h2>
              <p className="mt-1.5">
                For buyers searching for villas for sale Dubai South, Raiha Villas at Waada offers two villa types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">4 Bedroom Villa at Raiha Villas</h3>
                  <p className="mt-0.5">
                    The 4-bedroom villa starts from 3,638 sq ft, with prices from AED 4,900,000. These are semi-detached villas in the Raiha cluster of Waada. Detailed layout specifications are available on request.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">6 Bedroom Villa at Raiha Villas</h3>
                  <p className="mt-0.5">
                    The 6-bedroom villas are stand-alone homes of around 5,053 sq ft with a maid’s room. Six bedroom villa prices are shared with the current price list on request.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Raiha at Dubai South floor plans are available by villa type. Buyers seeking Raiha at Dubai South floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Raiha at Dubai South price starts from AED 4,900,000 for a 4-bedroom villa. Six bedroom villa prices are shared with the current price list on request. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Raiha Villas booking is processed through the BT Properties sales team, and the price and the Raiha at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Raiha Villas is an off-plan project, and the Raiha at Dubai South handover date is Q4 2028. Buyers should secure a documented handover schedule at the point of booking and confirm exact milestone and completion dates in writing with BT Properties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas Dubai South Location
              </h2>
              <p className="mt-1.5">
                Raiha Villas is located in Waada, Dubai South.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Waada Retail Centre — within the community</li>
                  <li>Waada Central Park — within the community</li>
                  <li>School and Hospital — within the community</li>
                  <li>Al Maktoum International Airport — 10 minutes</li>
                  <li>Expo City Dubai — 15 minutes</li>
                  <li>Dubai Marina — 25 minutes</li>
                  <li>Downtown Dubai — 35 minutes</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "waada" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Waada is an off-plan master community in Dubai South by BT Properties (BT Holdings). Also searched as Waada by BT Properties and Waada by Bahria Town, Waada Dubai South covers more than 1.3 million sq m and brings together 1 to 3-bedroom apartments, 3 and 4-bedroom townhouses and 4 to 6-bedroom villas. As a BT Properties new launch, Waada has handover planned for Q4 2028, with the Waada Dubai South price starting from AED 980,000. For buyers searching for Dubai South off-plan apartments, Waada Dubai townhouses and villas for sale, BT Properties Waada combines a connected, green master plan with a flexible payment plan.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Waada Dubai South: Off-Plan Community by BT Properties
              </h2>
              <p className="mt-1.5">
                Waada is the flagship master-planned community of BT Properties in Dubai South, within the Waada by Bahria Town development. It is designed as a city within a city, with residential neighbourhoods, everyday conveniences, open spaces and community facilities in one connected place. The community suits families, professionals and investors, and offers a calm, suburban setting close to the airport, Expo City Dubai and major business hubs.
              </p>
              <p className="mt-2">
                Among the new launches Dubai South buyers are watching, BT Properties Waada stands out for its scale and its mix of home types. Phase 1 sold out within the first week of launch, and the first residents are expected from Q4 2028. For anyone exploring Dubai South off-plan projects, Waada offers one of the widest ranges of apartments, townhouses and villas in a single master community.
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties (BT Holdings)"],
                ["Property Type", "Apartments, Townhouses and Standalone Villas"],
                ["Unit Types", "Studio, 1, 2 and 3 Bedroom apartments; 3 and 4 Bedroom townhouses; 4 to 6 Bedroom villas"],
                ["Size", "400-4,564 sq ft"],
                ["Handover", "Q4 2028"],
                ["Location", "Dubai South"],
                ["Payment Plan", "10% on booking, 55% during construction, 5% on handover, 30% post-handover over 24 months"],
                ["Lifestyle", "Families, professionals and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                The Waada master plan covers more than 1.3 million sq m and mixes low-rise villas and townhouses with mid to high-rise apartment buildings. Over 10 km of pedestrian, cycling and jogging routes and more than 150,000 sq m of open green space connect the neighbourhoods. Residential clusters within Waada include Altura and Cascada (apartments), Rayhan 1 (townhouses) and Raiha (villas), supported by a school and nursery, a community cultural center, mosques, healthcare and retail. Infrastructure is being delivered in phases, with Phase 1 construction ahead of schedule and Phase 2 infrastructure work following.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: Apartments, Townhouses and Villas
              </h2>
              <p className="mt-1.5">
                For buyers searching for apartments, townhouses or villas in Dubai South off-plan projects, Waada offers three home types in one master community.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">Apartments at Waada</h3>
                  <p className="mt-0.5">
                    Apartments range from 1 to 3-bedroom homes (Studios Sold Out), sized 400 to 2,325 sq ft, with prices from AED 980,000. They are planned in modern mid and high-rise buildings with large windows, balconies in select layouts and community views.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">Waada Dubai Townhouses</h3>
                  <p className="mt-0.5">
                    Waada townhouses Dubai South buyers can choose from are 3 and 4-bedroom homes sized 1,882 to 2,605 sq ft, with landscaped surroundings and private outdoor space. For buyers comparing Waada Dubai townhouses with apartments, they offer more space, a family-friendly layout and a quieter cluster setting. Townhouse price: Update soon.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">Villas at Waada</h3>
                  <p className="mt-0.5">
                    The 4 to 6-bedroom villas are sized 3,606 to 4,564 sq ft, designed for larger families who want space and privacy. Price: Update soon.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Waada floor plans are available by home type and size. Buyers seeking Waada floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Waada Dubai South price starts from AED 980,000 for apartments. Townhouse and villa prices: Update soon. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Waada booking is processed through the developer’s sales team, and the price and the BT Properties Waada payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Waada is an off-plan community with handover in Q4 2028. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Waada is located in Dubai South, next to the Expo City Dubai legacy site and a few minutes from Al Maktoum International Airport. The community connects to Emirates Road and Sheikh Mohammed bin Zayed Road, and sits near Jebel Ali Free Zone, Dubai Industrial City and Logistics City.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: 7 minutes</li>
                  <li>Expo City Dubai: 10 minutes</li>
                  <li>Dubai Marina: 25-30 minutes</li>
                  <li>Palm Jumeirah: 30-35 minutes</li>
                  <li>Downtown Dubai: 35-40 minutes</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Invest in Waada by BT Properties
              </h2>
              <p className="mt-1.5">
                Ready to grow your property portfolio in Dubai? Consider Waada by BT Properties as your next investment opportunity. Before you commit, compare properties for sale in Waada by entry price, payment plan, location, handover date and expected rental demand. A well-researched purchase can help you build long-term value, although returns are never guaranteed. Speak with Waada BT Properties today for current availability and details on the Waada project Dubai, and invest with clarity and confidence.
              </p>
            </div>
          </div>
        ) : p.slug === "waada-phase-2" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Waada Phase 2: Coming Soon
              </h2>
              <p className="mt-1.5">
                Waada Phase 2 is the upcoming next phase of Waada, the master-planned community by BT Properties in Dubai South. Unit types, sizes, floor plans, prices, payment plans and handover dates for Phase 2 have not been published yet and will be announced by BT Properties at launch.
              </p>
              <p className="mt-2">
                Register your interest using the form below to receive official Phase 2 updates, pricing and availability first as soon as registrations open.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                About the Waada Master Community in Dubai South
              </h2>
              <p className="mt-1.5">
                Waada by BT Properties covers more than 1.3 million sq m in Dubai South, bringing together residential neighbourhoods, over 150,000 sq m of open green space and more than 10 km of walking, cycling and jogging trails.
              </p>
              <p className="mt-2">
                Confirmed amenities across the Waada master community include schools and a nursery, healthcare services, retail outlets, mosques, landscaped parks and a community cultural centre, located a few minutes from Al Maktoum International Airport and Expo City Dubai.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Altura at Waada is an apartment project by BT Properties in Waada, the master community the company is building in Dubai South. The project offers studio, 1 bedroom and 2 bedroom apartments from 400 to 1,277 sq ft, planned for handover in Q1 2029. Altura is the first apartment release in Waada and sits inside the community, close to its parks, trails and the district centre.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Altura at Waada Dubai South: Off-Plan Apartments in Waada
              </h2>
              <p className="mt-1.5">
                Waada in Dubai South is the master-planned community by BT Properties where Altura at Waada is located. Designed for professionals, families and investors, Altura offers thoughtfully planned 1 and 2-bedroom apartments with a clean architectural profile, smart home features and generous natural light (studio apartments are sold out).
              </p>
              <p className="mt-2">
                Altura is an off-plan residential tower project scheduled for handover in Q1 2029, positioned within walking distance of Waada&rsquo;s landscaped parks and neighbourhood amenities. Looking for the second phase? Explore{" "}
                <a href="/project/altura-2" className="font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
                  Altura 2 at Waada
                </a>
                .
              </p>
            </div>

            <KeyProjectHighlights
              items={[
                ["Developer", "BT Properties"],
                ["Property Type", "Apartments"],
                ["Unit Types", "Studio (Sold Out), 1 Bedroom and 2 Bedroom apartments"],
                ["Size", "400-1,277 sq ft"],
                ["Handover", "Q1 2029"],
                ["Location", "Waada, Dubai South"],
                ["Payment Plan", "10% on booking, 60% during construction, 30% on handover"],
                ["Lifestyle", "Professionals, families and investors"],
              ]}
            />

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Altura sits within the Waada masterplan, a community of more than 1.3 million sq m with apartments, townhouses and villas around parks, walking and cycling trails, schools, healthcare and retail. The Altura district is the signature residential tower district of the community, beside the Cascada buildings and across from the Rayhan townhouses.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: Studio, 1 and 2 Bedroom Apartments
              </h2>
              <p className="mt-1.5">
                For buyers searching for off-plan 1-bedroom or 2-bedroom apartments in Dubai South, Altura at Waada offers practical layouts inside a connected master community. Studio residences at Altura are sold out.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">Studio Apartment at Altura at Waada (Sold Out)</h3>
                  <p className="mt-0.5">
                    The studio apartment layout at Altura at Waada spans 400-442 sq ft with open-plan living, an equipped kitchenette and modern bathroom fittings. Studios at Altura are currently sold out.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">1 Bedroom Apartment at Altura at Waada</h3>
                  <p className="mt-0.5">
                    The 1-bedroom apartment at Altura at Waada is sized 744-757 sq ft, featuring a separate en-suite bedroom, a balcony in select layouts and a spacious living area. Pricing is available on request and confirmed in writing before booking.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">2 Bedroom Apartment at Altura at Waada</h3>
                  <p className="mt-0.5">
                    The 2-bedroom apartment at Altura at Waada is sized 1,130-1,277 sq ft, with a master en-suite, a secondary bedroom, a well-proportioned kitchen, a balcony and open living space. Pricing is available on request and confirmed in writing before booking.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Altura at Waada floor plans are organised by apartment type and size. Request the detailed floor plan for your preferred 1 or 2-bedroom layout via WhatsApp or the enquiry form below, as layouts, sizes and prices vary by floor, view and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The studios at Altura are sold out, and pricing for available 1 bedroom and 2 bedroom apartments is provided on request (Ask For Price). The exact price of a home depends on its floor, view and the release it belongs to, and the price of the unit you choose is confirmed in writing before you book.
              </p>
              <p className="mt-2">
                Bookings are handled by the BT Properties sales team, and both the unit price and the 10/60/30 payment plan should be confirmed in writing prior to reservation. A 4% government fee applies separately.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Altura is an off plan project with handover planned for Q1 2029. Construction is under way in Waada, and the homes are handed over once the building is complete and the final 30 percent under the payment plan falls due.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Altura at Waada Location in Waada, Dubai South
              </h2>
              <p className="mt-1.5">
                Altura stands inside Waada in Dubai South, a few minutes from Al Maktoum International Airport and next to Expo City Dubai. Sheikh Mohammed Bin Zayed Road and Emirates Road connect the community to the rest of Dubai, with Dubai Marina about 25 minutes away and Downtown Dubai about 35 minutes.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport — 10 minutes</li>
                  <li>Expo 2020 site — 15 minutes</li>
                  <li>Dubai Marina — 25 minutes</li>
                  <li>Palm Jumeirah — 30 minutes</li>
                  <li>Downtown Dubai — 35 minutes</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Altura Bahria Town
              </h2>
              <p className="mt-1.5">
                Looking for a modern place to live or invest? Discover Altura Bahria Town and explore options that suit your lifestyle and budget. Whether you&rsquo;re planning a new family home or a long-term investment, Altura Residences are worth considering for their location, layout, price and payment plan. Contact our team today for the latest details on Altura property and take your next step with confidence.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ================================ FAQS ================================ */}
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-bark px-5 py-10 sm:rounded-3xl sm:px-12 sm:py-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image src="/images/about-villa-front.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">FAQS</span>
                <h2 className="mt-4 font-display text-[30px] leading-tight text-white sm:mt-5 sm:text-[46px]">Frequently asked questions</h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  {p.faqIntro ||
                    "Find answers to the most common questions about Bahria Town Dubai, including its location, properties, amenities, investment potential, and payment plans."}
                </p>
              </div>
            </div>
            <div className="mt-8 grid items-start gap-4 md:grid-cols-2 sm:mt-10">
              <div className="space-y-4">
                {faqCol1.map((f) => {
                  const isOpen = openFaqs.includes(f.idx);
                  return (
                    <button
                      type="button"
                      key={f.q}
                      onClick={() => toggleFaq(f.idx)}
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-4 text-left shadow transition hover:bg-white sm:p-5"
                    >
                      <span className="flex items-start justify-between gap-3 pointer-events-none">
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
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-4 text-left shadow transition hover:bg-white sm:p-5"
                    >
                      <span className="flex items-start justify-between gap-3 pointer-events-none">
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
