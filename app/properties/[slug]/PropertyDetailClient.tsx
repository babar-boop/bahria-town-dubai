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
import { useState } from "react";
import { FAQS, DISTRICTS, PAYMENT_PLAN_7030, PROPERTY_DETAILS, PROJECT_DETAIL_URL } from "../../data";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import LeadForm from "../../components/LeadForm";
import AmenityIcon, { AMENITIES } from "../../components/AmenityIcon";

const TABS = [
  { key: "overview", label: "Overview", target: "overview" },
  { key: "floor-plan", label: "Floor Plan", target: "floor-plan" },
  { key: "payment-plan", label: "Payment Plan", target: "payment-plan" },
  { key: "amenities", label: "Amenities", target: "amenities" },
  { key: "location", label: "Location", target: "location" },
];

export default function PropertyDetailClient({ p }: { p: (typeof PROPERTY_DETAILS)[string] }) {

  const [heroImg, setHeroImg] = useState(p.hero);
  const [activeTab, setActiveTab] = useState("overview");
  const [district, setDistrict] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [showMoreSizes, setShowMoreSizes] = useState(false);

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
    { top: p.beds.split(" ")[0], bottom: p.beds.split(" ").slice(1).join(" ") || "Beds" },
    { top: p.size.split(" ")[0], bottom: "sq ft" },
    { top: p.type, bottom: "Off-plan" },
    { top: "Handover", bottom: p.handover },
  ].filter((c) => c.top && c.bottom);

  return (
    <main className="bg-white text-ink">
      <SiteHeader
        homePrefix="/"
        light
        onProjectSelect={(key) => {
          if (key) window.location.href = PROJECT_DETAIL_URL[key];
        }}
      />

      {/* ============================ BREADCRUMB + TITLE ============================ */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <nav className="flex items-center gap-2 text-[14px] text-stone-500" aria-label="Breadcrumb">
          <a href="/" className="flex items-center gap-1.5 hover:text-gold-dark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Home
          </a>
          <span>&gt;</span>
          <a href="/properties" className="hover:text-gold-dark">BT Properties</a>
          <span>&gt;</span>
          <span className="text-stone-600">{p.name}</span>
        </nav>
        <h1 className="mt-6 font-display text-[44px] leading-tight text-gold sm:text-[56px]">{p.name}</h1>
        <p className="mt-2 text-[17px] text-stone-500">{p.location}</p>
      </div>

      {/* ================================ HERO ================================ */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={heroImg}
                alt={`${p.name} — Waada, Dubai South`}
                width={1600}
                height={1000}
                className="aspect-[16/10] w-full object-cover"
                priority
              />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-4">
              {p.gallery.map((g, i) => (
                <button
                  key={g.img}
                  onClick={() => setHeroImg(g.img)}
                  aria-label={`View ${g.alt}`}
                  className={`relative overflow-hidden rounded-xl transition ${
                    heroImg === g.img ? "ring-2 ring-gold" : "opacity-90 hover:opacity-100"
                  }`}
                >
                  <Image src={g.img} alt={g.alt} width={400} height={260} className="aspect-[3/2] w-full object-cover" />
                  {i === p.gallery.length - 1 && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-gold-dark shadow">+ 10 more</span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="inline-block rounded-full bg-bark px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wide text-white">
              {p.status}
            </span>
            {facts.length > 0 && (
              <ul className="mt-6 space-y-5">
                {facts.map((f) => (
                  <li key={f.label} className="flex items-center gap-4 text-[18px] font-medium">
                    <span className="text-ink">{f.icon}</span>
                    {f.label}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-[20px] font-semibold text-gold-dark">{p.from}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-lg bg-gold px-6 py-3 text-[14px] font-semibold text-white shadow hover:bg-gold-dark"
              >
                Register Interest
              </a>
              <a
                href="#contact"
                className="rounded-lg bg-ink px-6 py-3 text-[14px] font-semibold text-white shadow hover:bg-black"
              >
                Download Brochure
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-stone-200 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand text-gold-dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                    <path d="M6 3h9l4 4v14H6V3z" strokeLinejoin="round" />
                    <path d="M9 12h7M9 16h7M9 8h3" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-[20px]">Download Brochure</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-stone-500">
                    Get detailed project information, floor plans and payment plans.
                  </p>
                  <a
                    href="#contact"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-gold-dark"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M12 4v12M6 10l6 6 6-6M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Download Now
                  </a>
                </div>
              </div>
              <div className="my-6 border-t border-stone-200" />
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand text-gold-dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-[20px]">Book a Free Consultation</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-stone-500">
                    Speak to our property experts today and find the best option for you.
                  </p>
                  <a
                    href="#contact"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-gold-dark"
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
      <div className="mt-14 border-y border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-around px-4 sm:px-6">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => goToTab(t.key, t.target)}
              className={`border-b-2 px-2 py-4 text-[16px] font-medium transition sm:px-6 sm:text-[18px] ${
                activeTab === t.key
                  ? "border-gold text-gold-dark"
                  : "border-transparent text-stone-500 hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ============================== OVERVIEW ============================== */}
      <section id="overview" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
          <div className="rounded-2xl border border-stone-200 p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-10">
            <h2 className="font-display text-[32px] sm:text-[36px]">Property Overview</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">{p.overview}</p>
            {overviewCells.length > 0 && (
              <div className="mt-8 grid grid-cols-2 divide-x divide-stone-200 sm:grid-cols-4">
                {overviewCells.map((c) => (
                  <div key={c.top + c.bottom} className="px-4 py-1 text-center first:pl-0 sm:text-left">
                    <p className="text-[16px] font-semibold leading-snug">{c.top}</p>
                    <p className="text-[16px] font-semibold leading-snug">{c.bottom}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="rounded-2xl border border-stone-200 p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
            <h3 className="font-display text-[26px]">Payment plan</h3>
            {p.paymentPlan === "soon" ? (
              <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
                Prices and the payment plan for Waada Phase 2 are announcing soon. Register your interest below
                and our team will share the launch details first.
              </p>
            ) : (
              <>
                <p className="mt-1 text-[13.5px] text-stone-500">Flexible payment plan</p>
                <div className="mt-5 divide-y divide-stone-200">
                  {PAYMENT_PLAN_7030.map((r) => (
                    <div key={r.title} className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${r.dot}`} />
                        <div>
                          <p className="text-[15px] font-semibold">{r.title}</p>
                          <p className="text-[12.5px] text-stone-500">{r.sub}</p>
                        </div>
                      </div>
                      <span className="text-[20px] font-bold text-gold-dark">{r.pct}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        <a
          href="#contact"
          className="mt-6 inline-block rounded-lg bg-gold px-7 py-3 text-[14px] font-semibold text-white shadow hover:bg-gold-dark"
        >
          Download Brochure
        </a>
      </section>

      {/* ============================ KEY FEATURES ============================ */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[38px] text-gold sm:text-[44px]">Key Features</h2>
            <ul className="mt-8 space-y-6">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-4 text-[17px] font-medium">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-ink text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4 w-4">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={p.featuresImg}
              alt={`${p.name} residential towers`}
              width={1600}
              height={1000}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =========================== PAYMENT PLAN ============================ */}
      <section id="payment-plan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-[38px] sm:text-[44px]">
              {p.name.split(" ")[0]} <span className="text-gold">Payment Plan</span>
            </h2>
            <a href="#contact" className="rounded-full border border-gold px-6 py-2.5 text-[13px] font-medium uppercase tracking-wide text-gold-dark hover:bg-gold hover:text-white">
              Get Payment Plan
            </a>
          </div>
          {p.paymentPlan === "soon" ? (
            <p className="mt-8 text-[15px] leading-relaxed text-stone-600">
              Prices and the payment plan for Waada Phase 2 are announcing soon. Register your interest below
              and our team will share the launch details first.
            </p>
          ) : (
            <>
              <div className="mt-8 divide-y divide-stone-200">
                {PAYMENT_PLAN_7030.map((r) => (
                  <div key={r.title} className="flex items-start justify-between gap-4 py-6">
                    <div className="flex items-start gap-4">
                      <span className={`mt-2 h-4 w-4 shrink-0 rounded-full ${r.dot}`} />
                      <div>
                        <p className="text-[18px] font-bold">{r.title}</p>
                        <p className="mt-0.5 text-[13.5px] text-stone-500">{r.sub}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block min-w-[92px] rounded-lg px-4 py-2.5 text-center text-[18px] font-bold ${r.pill}`}>
                        {r.pct}
                      </span>
                      <span className="mt-1.5 block text-[12.5px] text-stone-400">{r.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] text-stone-500">
                Phase-1 launch plan for Waada by BT Properties. Instalments vary by building and release; a 4% DLD
                registration fee applies separately.
              </p>
            </>
          )}
        </div>
      </section>

      {/* ============================= AMENITIES ============================= */}
      <section id="amenities" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6">
        <h2 className="font-display text-[38px] sm:text-[46px]">
          Amenities &amp; <span className="text-gold">Facilities</span>
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map((a) => (
            <div
              key={a.name}
              className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white px-5 py-5 shadow-sm"
            >
              <span className="text-gold-dark">
                <AmenityIcon kind={a.icon} />
              </span>
              <span className="text-[15px] font-medium">{a.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ FLOOR PLAN ============================= */}
      <section id="floor-plan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6">
        <h2 className="font-display text-[38px] sm:text-[46px]">
          {p.name.split(" ")[0]} <span className="text-gold">Floor Plan</span>
        </h2>
        {p.floorPlans.length === 0 ? (
          <p className="mt-8 max-w-2xl rounded-2xl border border-stone-200 bg-cream p-6 text-[15px] leading-relaxed text-stone-600">
            Floor plans and prices for Waada Phase 2 are announcing soon. Register your interest below and our
            team will share them as soon as the launch opens.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {p.floorPlans.map((f) => (
            <article key={f.name} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
              <div className="p-4 pb-0">
                <div className="overflow-hidden rounded-xl">
                  <Image src={f.img} alt={`${f.name} at ${p.name}`} width={800} height={520} className="aspect-[3/2] w-full object-cover" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[20px]">{f.name}</h3>
                <div className="mt-4 divide-y divide-stone-200 text-[14px]">
                  <div className="flex items-center justify-between py-3">
                    <span className="text-stone-500">Property type</span>
                    <strong>{p.type}</strong>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-stone-500">Size</span>
                    <span className="rounded-full bg-sand px-3 py-1 text-[12.5px] font-semibold text-gold-dark">{f.size}</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-stone-500">Price</span>
                    <strong className="text-gold-dark">{f.price}</strong>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-stone-500">Category</span>
                    <strong>Floor layout</strong>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="mt-4 block rounded-lg bg-gold py-3 text-center text-[14px] font-semibold text-white hover:bg-gold-dark"
                >
                  View floor plan
                </a>
              </div>
            </article>
            ))}
          </div>
        )}
        <button
          onClick={() => document.getElementById("location")?.scrollIntoView({ behavior: "smooth" })}
          className="mt-8 rounded-lg border border-gold px-7 py-3 text-[14px] font-medium text-gold-dark hover:bg-gold hover:text-white"
        >
          More Details
        </button>
      </section>

      {/* ========================== INTERACTIVE MAP =========================== */}
      <section id="location" className="relative scroll-mt-24 overflow-hidden bg-bark py-20">
        <div className="absolute inset-0 opacity-[0.10]">
          <Image src="/images/orig-waada-masterplan-plan.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[13px] uppercase tracking-[0.25em] text-white/80">Interactive Map</p>
          <h2 className="mt-3 max-w-xl font-display text-[38px] leading-tight text-white sm:text-[46px]">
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
                  className={`block w-full border-b border-white/25 py-5 text-left transition ${
                    district === i ? "pl-2" : "opacity-85 hover:opacity-100"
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
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-bark px-6 py-12 sm:px-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image src="/images/about-villa-front.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">/FAQs</span>
                <h2 className="mt-5 font-display text-[38px] text-white sm:text-[46px]">Frequently asked questions</h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  Find answers to the most common questions about Bahria Town Dubai, including its
                  location, properties, amenities, investment potential, and payment plans.
                </p>
              </div>
              <a href="#contact" className="rounded-full border border-white/70 px-6 py-2.5 text-[13px] font-medium uppercase tracking-wide text-white hover:bg-white hover:text-bark">
                View All
              </a>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {FAQS.map((f, i) => {
                const open = openFaq === i;
                return (
                  <button
                    key={f.q}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">{f.q}</span>
                      <span className="shrink-0 text-[20px] leading-none text-gold-dark">{open ? "−" : "+"}</span>
                    </span>
                    {open && <span className="mt-3 block text-[13.5px] normal-case leading-relaxed tracking-normal text-stone-600">{f.a}</span>}
                  </button>
                );
              })}
            </div>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-full border border-white/70 px-6 py-2.5 text-[14px] text-white hover:bg-white hover:text-bark"
            >
              Contact us our expert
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
