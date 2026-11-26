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

export default function PropertyDetailClient({
  p,
  h1,
}: {
  p: (typeof PROPERTY_DETAILS)[string];
  h1?: string;
}) {

  const [heroImg, setHeroImg] = useState(p.hero);
  const [activeTab, setActiveTab] = useState("overview");
  const [district, setDistrict] = useState(0);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [showMoreSizes, setShowMoreSizes] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allFaqs = (p.faqs || FAQS).map((f, idx) => ({ ...f, idx }));
  const faqCol1 = allFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = allFaqs.filter((_, idx) => idx % 2 === 1);
  const shortName = p.shortName || p.name.split(" ")[0];
  const visibleTabs = p.slug === "waada" ? TABS.filter((t) => t.key !== "floor-plan") : TABS;
  const paymentPlanTitle = p.paymentPlanTitle || shortName;
  const paymentStages = p.paymentStages || PAYMENT_PLAN_7030;
  const amenitiesList = p.amenities || AMENITIES;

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
        <h1 className="mt-6 font-display text-[44px] leading-tight text-gold sm:text-[56px]">{h1 || p.name}</h1>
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
              {p.gallery.map((g) => (
                <button
                  key={g.img}
                  onClick={() => setHeroImg(g.img)}
                  aria-label={`View ${g.alt}`}
                  className={`relative overflow-hidden rounded-xl transition ${heroImg === g.img ? "ring-2 ring-gold" : "opacity-90 hover:opacity-100"
                    }`}
                >
                  <Image src={g.img} alt={g.alt} width={400} height={260} className="aspect-[3/2] w-full object-cover" />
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
          {visibleTabs.map((t) => (
            <a
              key={t.key}
              href={`#${t.target}`}
              onClick={() => {
                setActiveTab(t.key);
                document.getElementById(t.target)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`border-b-2 px-2 py-4 text-[16px] font-medium transition sm:px-6 sm:text-[18px] cursor-pointer ${activeTab === t.key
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
                    {c.bottom && <p className="text-[16px] font-semibold leading-snug">{c.bottom}</p>}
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
                  {paymentStages.map((r) => (
                    <div key={r.title} className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${r.dot}`} />
                        <p className="text-[15px] font-semibold">{r.title}</p>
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
          BT Payment Plan Offer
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
              {paymentPlanTitle} <span className="text-gold">Payment Plan</span>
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
                {paymentStages.map((r) => (
                  <div key={r.title} className="flex items-center justify-between gap-4 py-6">
                    <div className="flex items-center gap-4">
                      <span className={`h-4 w-4 shrink-0 rounded-full ${r.dot}`} />
                      <p className="text-[18px] font-bold">{r.title}</p>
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
          {amenitiesList.map((a) => (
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
      {p.slug !== "waada" && (
      <section id="floor-plan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6">
        <h2 className="font-display text-[38px] sm:text-[46px]">
          {shortName} <span className="text-gold">Floor Plan</span>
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
                    {f.href ? (
                      <a href={f.href} className="block">
                        <Image src={f.img} alt={`${f.name} at ${p.name}`} width={800} height={520} className="aspect-[3/2] w-full object-cover transition duration-300 hover:scale-[1.02]" />
                      </a>
                    ) : (
                      <Image src={f.img} alt={`${f.name} at ${p.name}`} width={800} height={520} className="aspect-[3/2] w-full object-cover" />
                    )}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-[20px]">
                    {f.href ? (
                      <a href={f.href} className="transition hover:text-gold-dark">
                        {f.name}
                      </a>
                    ) : (
                      f.name
                    )}
                  </h3>
                  <div className="mt-4 divide-y divide-stone-200 text-[14px]">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-stone-500">Property type</span>
                      <strong>{f.type || p.type}</strong>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <span className="shrink-0 text-stone-500">Size</span>
                      <span className="rounded-full bg-sand px-3 py-1 text-right text-[12.5px] font-semibold text-gold-dark">{f.size}</span>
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
                    href={f.href || "#contact"}
                    className="mt-4 block rounded-lg bg-gold py-3 text-center text-[14px] font-semibold text-white hover:bg-gold-dark"
                  >
                    View floor plan
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
        <a
          href="#location"
          onClick={() => setActiveTab("location")}
          className="mt-8 inline-block rounded-lg border border-gold px-7 py-3 text-[14px] font-medium text-gold-dark hover:bg-gold hover:text-white"
        >
          More Details
        </a>
      </section>
      )}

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
                <a
                  key={d.name}
                  href={d.href}
                  onMouseEnter={() => setDistrict(i)}
                  className={`group flex items-center justify-between border-b border-white/25 py-4 text-left transition ${district === i ? "pl-2" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  <div>
                    <span className="font-display text-[26px] text-white transition group-hover:text-gold-light">{d.name}</span>
                    <span className="mt-1 block text-[12px] uppercase tracking-[0.18em] text-white/75">{d.desc}</span>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 shrink-0 text-white/60 transition group-hover:translate-x-1 group-hover:text-gold-light">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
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
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {p.slug === "raima" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Raima at Waada is an off-plan villa project in Waada, Dubai South, by BT Properties. Raima at Waada Dubai South offers 4-bedroom semi-detached villas, with handover in Q4 2028. For buyers searching for a 4 bedroom villa Dubai South or villas for sale Dubai South, Raima at Waada combines private outdoor space with a self-sufficient master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raima at Waada Dubai South: Off-Plan Villas in Waada
              </h2>
              <p className="mt-1.5">
                Waada is the master community in Dubai South where Raima at Waada is located, within the Waada by Bahria Town development. The community is built around schools, healthcare, retail, parks and walking and cycling paths, so daily needs are close to home. Raima at Waada is one of the villa options for buyers looking at a 4 bedroom villa in Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Raima by BT Properties is an off-plan villa project, with handover in Q4 2028.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Properties (BT Holdings)</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Villas</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">4 Bedroom semi-detached villas</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Update soon</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Price</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Ask for Price</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 55% during construction, 5% on handover, 30% post-handover over 2 years</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Raima at Waada sits within the Waada by Bahria Town master community in Dubai South. The master plan includes more than 150,000 m² of green space, parks and linear parks, walking and cycling paths, and sports courts. Raima is part of the villa district of Waada, alongside the Altura and Cascada apartment districts and the Rayhan townhome district. A school, nursery, hospital, community mosque, retail centres and a cultural centre support everyday life within the community.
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
                    The 4-bedroom villa at Raima at Waada is a semi-detached home. It has spacious living and dining areas, a private garden and a terrace, and gives residents access to the community&rsquo;s pools, parks and clubhouse.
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
                A Raima at Waada booking is processed through the developer&rsquo;s sales team, and the price and the Raima at Waada payment plan for the selected unit should be confirmed in writing before booking. A 4% DLD registration fee applies separately.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Raima at Waada. Buyers should request the approval and documentation directly from BT Properties or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Raima at Waada is an off-plan project with handover in Q4 2028. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raima at Waada Location in Dubai South
              </h2>
              <p className="mt-1.5">
                Raima at Waada is located in Waada, Dubai South, in the Waada by Bahria Town master community, close to Al Maktoum International Airport and Expo City Dubai.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo City Dubai: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Palm Jumeirah: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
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

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings (BT Properties)</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Apartments</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Studio, 1 Bedroom and 2 Bedroom apartments</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">745-1,252 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q1 2029</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% post-handover over 24 months</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Professionals, families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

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
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Altura 2 at Waada. Buyers should request the approval and documentation directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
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
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo City Dubai: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Palm Jumeirah: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "cascada" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Cascada at Waada is a 16-floor off-plan apartment tower in Waada Dubai South, by BT Holdings. It is also searched as Cascada by BT Properties. Cascada Waada Dubai South offers 1 to 3-bedroom apartments, sized 760 to 2,812 sq ft, with handover in Q4 2028. The Cascada at Dubai South price starts from AED 872,000. For buyers searching for a 1 bedroom apartment Dubai South or a 2 bedroom apartment Dubai South, Cascada at Waada combines a cascading, greenery-focused design with the amenities of an integrated master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Cascada at Waada Dubai South: Off-Plan Apartments in Waada
              </h2>
              <p className="mt-1.5">
                Waada Dubai South is the master community where Cascada at Waada is located, within the Waada by Bahria Town development. The tower sits just past the main community gate, giving residents easy access to the city while keeping a calm, suburban feel. Cascada at Waada is one of the off-plan apartment options for buyers looking at a 1 bedroom apartment in Dubai South or a 2 bedroom apartment in Dubai South, designed for professionals, families and investors.
              </p>
              <p className="mt-2">
                Cascada by BT Holdings is an off-plan apartment project, with handover in Q4 2028. The Cascada at Dubai South price starts from AED 872,000, which makes the 1-bedroom apartment the entry point into the project.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Apartments</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">1 Bedroom, 2 Bedroom and 3 Bedroom apartments</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">760-2,812 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Number of Floors</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">16</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028 (October 2028)</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Ownership</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Freehold</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% on handover</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Professionals, families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Cascada at Waada sits within the Waada by Bahria Town master community in Dubai South. It is a single-building, 16-floor mid-rise development with a cascading architectural style, landscaped outdoor areas and resort-style amenities. The tower is designed to balance accessibility with privacy, making it suitable for families, professionals and investors looking at one of Dubai’s fast-growing southern districts.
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
                    The 1-bedroom apartment at Cascada at Waada is sized at 760 sq ft, with prices from AED 872,000. It is the entry-level apartment type at Cascada, with an efficient layout, a spacious living area and floor-to-ceiling windows.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">2 Bedroom Apartment at Cascada at Waada</h3>
                  <p className="mt-0.5">
                    The 2-bedroom apartments at Cascada at Waada range from 1,084 to 1,753 sq ft, with prices from AED 1.2M. Layouts come in several types, with generous living space and premium finishes.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Apartment at Cascada at Waada</h3>
                  <p className="mt-0.5">
                    The 3-bedroom apartments at Cascada at Waada range from 1,534 to 2,812 sq ft, with prices from AED 1.7M. These are the largest homes in the project, suited to growing families.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Cascada at Dubai South floor plans are listed by layout type and size. Buyers seeking Cascada at Dubai South floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Cascada at Dubai South price starts from AED 872,000 for a 1-bedroom apartment. Prices, availability and purchase conditions may change frequently, so the latest price and unit availability should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Cascada at Waada booking is processed through the developer’s sales team, and the price and the Cascada at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit and floor in writing, as prices can vary by unit, view and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Cascada at Waada. Buyers should request the approval and documentation directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Cascada at Waada is an off-plan project, and the Cascada at Dubai South handover date is Q4 2028. Expected completion is 31 October 2028. Booking was expected from 1 November 2025 and construction started on 2 November 2025. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Cascada Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Cascada at Waada is located in Waada Dubai South, in the Waada by Bahria Town master community, just past the main community gate. The location gives access to business hubs, leisure destinations, schools and healthcare facilities.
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
                Cascada 2 at Waada is an off-plan apartment project in Waada, Dubai South, by BT Holdings. It is also searched as Cascada 2 by BT Properties. Cascada 2 Waada Dubai South offers 1 to 3-bedroom apartments, sized 760 to 2,813 sq ft, with handover in Q4 2028. The Cascada 2 at Dubai South price starts from AED 872,000. For buyers searching for a 1 bedroom apartment Dubai South or a 2 bedroom apartment Dubai South, Cascada 2 at Waada combines modern layouts with a flexible post-handover payment plan.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Cascada 2 at Waada Dubai South: Off-Plan Apartments in Waada
              </h2>
              <p className="mt-1.5">
                Waada Dubai South is the master community where Cascada 2 at Waada is located, within the Waada by Bahria Town development. Cascada 2 is the second phase of the Cascada development, planned with contemporary floor plans, premium fixtures and functional living spaces. The community includes landscaped parks, children’s play areas, commercial zones and shared spaces, giving residents an active and complete lifestyle. It is one of the off-plan apartment options for buyers looking at a 1 bedroom apartment in Dubai South or a 2 bedroom apartment in Dubai South, designed for families, professionals and investors.
              </p>
              <p className="mt-2">
                Cascada 2 by BT Holdings is an off-plan apartment project, with handover in Q4 2028. The Cascada 2 at Dubai South price starts from AED 872,000, which makes the 1-bedroom apartment the entry point into the project.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings (BT Properties)</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Apartments</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">1 Bedroom, 2 Bedroom and 3 Bedroom apartments</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">760-2,813 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% post-handover over 24 months</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Professionals, families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Cascada 2 at Waada sits within the Waada by Bahria Town master community in Dubai South. The master plan arranges residential blocks along well-planned roads with plenty of open areas and greenery. It includes a central mosque, parks and play areas for families, and a commercial zone near the entrance with shops, supermarkets and everyday services within walking distance. The infrastructure includes underground power, 24-hour water supply, drainage and solar street lights, with gated entrances and modern security systems.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 1, 2 and 3 Bedroom Apartments
              </h2>
              <p className="mt-1.5">
                For buyers searching for a 1 bedroom apartment Dubai South, a 2 bedroom apartment Dubai South, or a larger family home, Cascada 2 at Waada offers three apartment types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">1 Bedroom Apartment at Cascada 2 at Waada</h3>
                  <p className="mt-0.5">
                    The 1-bedroom apartments at Cascada 2 start from 760 sq ft, with prices from AED 872,000. It is the entry-level apartment type, with an efficient layout and a spacious living area.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">2 Bedroom Apartment at Cascada 2 at Waada</h3>
                  <p className="mt-0.5">
                    The 2-bedroom apartments at Cascada 2 offer room for families and professionals, with generous living space and premium finishes. Size and price: Update soon.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Apartment at Cascada 2 at Waada</h3>
                  <p className="mt-0.5">
                    The 3-bedroom apartments at Cascada 2 are the largest homes in the project, sized up to 2,813 sq ft. Starting price: Update soon.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Cascada 2 at Dubai South floor plans are available by layout type. Buyers seeking Cascada 2 at Dubai South floor plans should request the detailed floor plan for their selected unit, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                The Cascada 2 at Dubai South price starts from AED 872,000. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Cascada 2 at Waada booking is processed through the developer’s sales team, and the price and the Cascada 2 at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit and floor in writing, as prices can vary by unit, view and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Cascada 2 at Waada. Buyers should request the approval and documentation directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Cascada 2 at Waada is an off-plan project currently under construction, and the Cascada 2 at Dubai South handover date is Q4 2028. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Cascada 2 Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Cascada 2 at Waada is located in Waada Dubai South, in the Waada by Bahria Town master community. The location gives easy access to highways, public transport, shops, schools and healthcare facilities.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo City Dubai: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Palm Jumeirah: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "rayhan" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Rayhan 1 at Waada is an off-plan townhouse project in Waada, Dubai South, by BT Holdings. It is also searched as Rayhan 1 by BT Properties. Rayhan 1 Waada Dubai South offers 3 and 4-bedroom townhouses, sized 2,731 to 2,943 sq ft, with handover in Q4 2028. The Rayhan 1 at Dubai South price starts from AED 2,700,000. For buyers searching for townhouses for sale Dubai South, a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada combines spacious family layouts with a green, walkable master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 at Waada Dubai South: Off-Plan Townhouses in Waada
              </h2>
              <p className="mt-1.5">
                Waada Dubai South is the master community where Rayhan 1 at Waada is located, within the Waada by Bahria Town development. Rayhan 1 is a townhouse cluster close to Al Maktoum International Airport and Expo City Dubai, designed around landscaped greenery and shared community spaces. It is one of the options for buyers looking at townhouses for sale Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Rayhan 1 by BT Holdings is an off-plan townhouse project, with handover in Q4 2028. The Rayhan 1 at Dubai South price starts from AED 2,700,000, which makes the 3-bedroom townhouse the entry point into the project.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Townhouses</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">3 Bedroom and 4 Bedroom townhouses</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">2,731-2,943 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% on handover</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada sits within the Waada by Bahria Town master community in Dubai South. The master plan includes more than 10 km of pedestrian, cycling and jogging networks and over 150,000 m² of open green spaces. Rayhan 1 is planned alongside Cascada, Altura and Raiha, with a school and nursery and a community cultural center nearby. The townhouses are arranged in clusters, with Mediterranean-inspired landscaping and a focus on privacy and community living.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 3 and 4 Bedroom Townhouses
              </h2>
              <p className="mt-1.5">
                For buyers searching for a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada offers two townhouse types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 3-bedroom townhouse at Rayhan 1 is sized at 2,731 sq ft, with prices from AED 2,700,000. These are mid-units within the cluster, with a maid’s room, and are well suited to families and first-home buyers.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">4 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 4-bedroom townhouses at Rayhan 1 are sized at 2,934 to 2,943 sq ft, with a maid’s room. They are positioned at the end of each cluster, which gives them extra privacy and openness. Starting price: Update soon.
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
                The Rayhan 1 at Dubai South price starts from AED 2,700,000 for a 3-bedroom townhouse, with prices ranging up to around AED 3,600,000 across the project. Prices, availability and purchase conditions may change frequently, so the latest price and unit availability should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Rayhan 1 at Waada booking is processed through the developer’s sales team, and the price and the Rayhan 1 at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit in writing, as prices can vary by unit, cluster position and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Rayhan 1 at Waada. Buyers should request the approval and documentation directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is an off-plan project, and the Rayhan 1 at Dubai South handover date is Q4 2028. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is located in Waada Dubai South, in the Waada by Bahria Town master community, a few minutes from Al Maktoum International Airport and Expo City Dubai.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo City Dubai: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Palm Jumeirah: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "raiha" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Raiha Villas at Waada is an off-plan villa project in Dubai South, by BT Holdings. It is also searched as Raiha by BT Properties. Raiha at Dubai South offers 4 bedroom villas and 6 bedroom villas, sized from 3,638 sq ft, with handover in Q4 2028. The Raiha at Dubai South price starts from AED 3,900,000. For buyers searching for villas for sale Dubai South, Raiha Villas Dubai South combines a gated, family-focused enclave with the wider Waada master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas at Waada: Off-Plan Villas in Dubai South
              </h2>
              <p className="mt-1.5">
                Waada is the master community in Dubai South where Raiha Villas is located, within the Waada by Bahria Town development. Raiha is positioned near Waada’s main retail center, central park, school and hospital. Raiha at Dubai South is one of the villa options for buyers looking at a 4 bedroom villa in Dubai South or a 6 bedroom villa in Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Raiha by BT Holdings is an off-plan villa project, with handover in Q4 2028. The Raiha at Dubai South price starts from AED 3,900,000, which makes the 4-bedroom villa the entry point into the project.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings (BT Properties)</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Villas</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">4 Bedroom and 6 Bedroom villas</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">3,638-5,053 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Ownership</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Freehold</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% on handover</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Raiha Villas sits within the Waada by Bahria Town master community in Dubai South. It is a villa-only residential project within Waada, a master-planned community. The location gives access to major highways and nearby landmarks, so residents get a quiet setting without losing connectivity.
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
                    The 4-bedroom villa starts from 3,638 sq ft, with prices from AED 3,900,000. These are semi-detached villas in the Raiha cluster of Waada. Detailed layout and size range: Update soon.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">6 Bedroom Villa at Raiha Villas</h3>
                  <p className="mt-0.5">
                    The 6-bedroom villas are stand-alone homes of around 5,053 sq ft with a maid’s room. The starting price for the 6-bedroom villa is not yet confirmed, so the price should be confirmed in writing. Starting price: Update soon.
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
                The Raiha at Dubai South price starts from AED 3,900,000 for a 4-bedroom villa. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Raiha Villas booking is processed through the developer’s sales team, and the price and the Raiha at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Raiha Villas. Buyers should request the approval and documentation directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Raiha Villas is an off-plan project, and the Raiha at Dubai South handover date is Q4 2028. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas Dubai South Location
              </h2>
              <p className="mt-1.5">
                Raiha Villas is located in Waada, Dubai South, in the Waada by Bahria Town master community.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Waada Retail Centre: Update soon</li>
                  <li>Waada Central Park: Update soon</li>
                  <li>School and Hospital within Waada: Update soon</li>
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo 2020 site: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "rayhan" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Rayhan 1 at Waada is an off-plan townhouse project in Waada, Dubai South, by BT Holdings. It is also searched as Rayhan 1 by BT Properties. Rayhan 1 Waada Dubai South offers 3 and 4-bedroom townhouses, sized 2,731 to 2,943 sq ft, with handover in Q4 2028. The Rayhan 1 at Dubai South price starts from AED 2,700,000. For buyers searching for townhouses for sale Dubai South, a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada combines spacious family layouts with a green, walkable master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 at Waada Dubai South: Off-Plan Townhouses in Waada
              </h2>
              <p className="mt-1.5">
                Waada Dubai South is the master community where Rayhan 1 at Waada is located, within the Waada by Bahria Town development. Rayhan 1 is a townhouse cluster close to Al Maktoum International Airport and Expo City Dubai, designed around landscaped greenery and shared community spaces. It is one of the options for buyers looking at townhouses for sale Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Rayhan 1 by BT Holdings is an off-plan townhouse project, with handover in Q4 2028. The Rayhan 1 at Dubai South price starts from AED 2,700,000, which makes the 3-bedroom townhouse the entry point into the project.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Townhouses</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">3 Bedroom and 4 Bedroom townhouses</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">2,731-2,943 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% on handover</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada sits within the Waada by Bahria Town master community in Dubai South. The master plan includes more than 10 km of pedestrian, cycling and jogging networks and over 150,000 m² of open green spaces. Rayhan 1 is planned alongside Cascada, Altura and Raiha, with a school and nursery and a community cultural center nearby. The townhouses are arranged in clusters, with Mediterranean-inspired landscaping and a focus on privacy and community living.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: 3 and 4 Bedroom Townhouses
              </h2>
              <p className="mt-1.5">
                For buyers searching for a 3 bedroom townhouse Dubai South or a 4 bedroom townhouse Dubai South, Rayhan 1 at Waada offers two townhouse types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">3 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 3-bedroom townhouse at Rayhan 1 is sized at 2,731 sq ft, with prices from AED 2,700,000. These are mid-units within the cluster, with a maid’s room, and are well suited to families and first-home buyers.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">4 Bedroom Townhouse at Rayhan 1 at Waada</h3>
                  <p className="mt-0.5">
                    The 4-bedroom townhouses at Rayhan 1 are sized at 2,934 to 2,943 sq ft, with a maid’s room. They are positioned at the end of each cluster, which gives them extra privacy and openness. Starting price: Update soon.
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
                The Rayhan 1 at Dubai South price starts from AED 2,700,000 for a 3-bedroom townhouse, with prices ranging up to around AED 3,600,000 across the project. Prices, availability and purchase conditions may change frequently, so the latest price and unit availability should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Rayhan 1 at Waada booking is processed through the developer’s sales team, and the price and the Rayhan 1 at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Buyers should confirm the price for their selected unit in writing, as prices can vary by unit, cluster position and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Rayhan 1 at Waada. Buyers should request the approval and documentation directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is an off-plan project, and the Rayhan 1 at Dubai South handover date is Q4 2028. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Rayhan 1 Waada Dubai South Location
              </h2>
              <p className="mt-1.5">
                Rayhan 1 at Waada is located in Waada Dubai South, in the Waada by Bahria Town master community, a few minutes from Al Maktoum International Airport and Expo City Dubai.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo City Dubai: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Palm Jumeirah: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "raiha" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Raiha Villas at Waada is an off-plan villa project in Dubai South, by BT Holdings. It is also searched as Raiha by BT Properties. Raiha at Dubai South offers 4 bedroom villas and 6 bedroom villas, sized from 3,638 sq ft, with handover in Q4 2028. The Raiha at Dubai South price starts from AED 3,900,000. For buyers searching for villas for sale Dubai South, Raiha Villas Dubai South combines a gated, family-focused enclave with the wider Waada master community.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas at Waada: Off-Plan Villas in Dubai South
              </h2>
              <p className="mt-1.5">
                Waada is the master community in Dubai South where Raiha Villas is located, within the Waada by Bahria Town development. Raiha is positioned near Waada’s main retail center, central park, school and hospital. Raiha at Dubai South is one of the villa options for buyers looking at a 4 bedroom villa in Dubai South or a 6 bedroom villa in Dubai South, designed for families and long-term investors.
              </p>
              <p className="mt-2">
                Raiha by BT Holdings is an off-plan villa project, with handover in Q4 2028. The Raiha at Dubai South price starts from AED 3,900,000, which makes the 4-bedroom villa the entry point into the project.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings (BT Properties)</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Villas</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">4 Bedroom and 6 Bedroom villas</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">3,638-5,053 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Ownership</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Freehold</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% on handover</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Raiha Villas sits within the Waada by Bahria Town master community in Dubai South. It is a villa-only residential project within Waada, a master-planned community. The location gives access to major highways and nearby landmarks, so residents get a quiet setting without losing connectivity.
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
                    The 4-bedroom villa starts from 3,638 sq ft, with prices from AED 3,900,000. These are semi-detached villas in the Raiha cluster of Waada. Detailed layout and size range: Update soon.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">6 Bedroom Villa at Raiha Villas</h3>
                  <p className="mt-0.5">
                    The 6-bedroom villas are stand-alone homes of around 5,053 sq ft with a maid’s room. The starting price for the 6-bedroom villa is not yet confirmed, so the price should be confirmed in writing. Starting price: Update soon.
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
                The Raiha at Dubai South price starts from AED 3,900,000 for a 4-bedroom villa. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Raiha Villas booking is processed through the developer’s sales team, and the price and the Raiha at Dubai South payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Raiha Villas. Buyers should request the approval and documentation directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Raiha Villas is an off-plan project, and the Raiha at Dubai South handover date is Q4 2028. Expected completion date: Update soon. Sale start date: Update soon. Construction start date: Update soon. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Raiha Villas Dubai South Location
              </h2>
              <p className="mt-1.5">
                Raiha Villas is located in Waada, Dubai South, in the Waada by Bahria Town master community.
              </p>
              <div className="mt-3">
                <h3 className="font-display text-[17px] font-semibold text-gold-dark">Nearby Landmarks And Attractions:</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-6 text-stone-600">
                  <li>Waada Retail Centre: Update soon</li>
                  <li>Waada Central Park: Update soon</li>
                  <li>School and Hospital within Waada: Update soon</li>
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo 2020 site: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
                </ul>
              </div>
            </div>
          </div>
        ) : p.slug === "waada" ? (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Waada is an off-plan master community in Dubai South by BT Properties (BT Holdings). Also searched as Waada by BT Properties and Waada by Bahria Town, Waada Dubai South covers more than 1.3 million sq m and brings together studios, 1 to 3-bedroom apartments, 3 and 4-bedroom townhouses and 6-bedroom standalone villas. As a BT Properties new launch, Waada has handover planned for Q4 2028, with the Waada Dubai South price starting from AED 500,000. For buyers searching for Dubai South off-plan apartments, Waada Dubai townhouses and villas for sale, BT Properties Waada combines a connected, green master plan with a flexible payment plan.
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

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Properties (BT Holdings)</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Apartments, Townhouses and Standalone Villas</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Studio, 1, 2 and 3 Bedroom apartments; 3 and 4 Bedroom townhouses; 6 Bedroom villas</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">400-4,564 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Q4 2028</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 55% during construction, 5% on handover, 30% post-handover over 24 months</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Families, professionals and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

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
                    Apartments range from studios to 3-bedroom homes, sized 400 to 2,325 sq ft, with prices from AED 500,000. They are planned in modern mid and high-rise buildings with large windows, balconies in select layouts and community views.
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
                    The 6-bedroom standalone villas are sized around 4,564 sq ft, designed for larger families who want space and privacy. Price: Update soon.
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
                The Waada Dubai South price starts from AED 500,000 for apartments, so the Waada Dubai price is lowest for studios and 1-bedroom homes. Townhouse and villa prices: Update soon. Prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                A Waada booking is processed through the developer’s sales team, and the price and the BT Properties Waada payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published for Waada. Buyers should request the approval and documentation directly from BT Properties or its authorised sales channel and confirm the current status for their specific unit before booking.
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
                  <li>Al Maktoum International Airport: Update soon</li>
                  <li>Expo City Dubai: Update soon</li>
                  <li>Dubai Marina: Update soon</li>
                  <li>Palm Jumeirah: Update soon</li>
                  <li>Downtown Dubai: Update soon</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
            <div>
              <p>
                Altura at Waada is a 35-storey off-plan apartment in Waada, Dubai South, by BT Holdings. It is also searched as Altura by BT Properties, but lists the developer as BT Holdings. Altura Waada Dubai South offers studio to 2-bedroom apartments, sized 400 to 1,277 sq ft, with handover in April 2029 and prices from AED 460,000. For buyers searching for off plan apartments Dubai South, Altura at Waada combines a family-friendly master community with smart home technology and a studio for sale Dubai South entry point from AED 460,000.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Altura at Waada Dubai South: Off-Plan Apartments in Waada
              </h2>
              <p className="mt-1.5">
                Waada, Dubai South is the master community in Dubai South where Altura at Waada is located, in the Waada by Bahria Town community. Altura at Waada is one of the off plan apartments Dubai South buyers can consider in this community, with studio to 2-bedroom apartments, a clean architectural profile, smart home technology and spacious living areas, designed for professionals, families and investors.
              </p>
              <p className="mt-2">
                Altura by BT Holdings is an off-plan apartment project, with handover in April 2029. Altura at Waada price starts from AED 460,000, which makes the studio for sale Dubai South option at Altura the entry point into Waada, Dubai South.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Key Project Highlights
              </h2>
              <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full min-w-[560px] text-[14px]">
                  <thead className="bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
                    <tr>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left sm:w-40">Feature</div>
                      </th>
                      <th className="w-1/2 px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Details</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Developer</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">BT Holdings</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Property Type</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Apartments</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Unit Types</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Studio, 1 Bedroom and 2 Bedroom apartments</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Size</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">400-1,277 sq ft</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Handover</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">April 2029</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Location</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Waada, Dubai South</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Payment Plan</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">10% on booking, 60% during construction, 30% on handover</div>
                      </td>
                    </tr>
                    <tr className="bg-stone-50/50">
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-36 text-left font-semibold text-stone-700 sm:w-40">Lifestyle</div>
                      </td>
                      <td className="px-4 py-2.5 sm:px-6">
                        <div className="mx-auto w-full max-w-md text-left">Professionals, families and investors</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Master Plan and Development Framework
              </h2>
              <p className="mt-1.5">
                Altura at Waada sits within the Waada by Bahria Town master community in Dubai South, an integrated community in the centre of Dubai South. Altura is a 35-storey high-rise with smart home technology, resort-style amenities and panoramic views, designed for future-forward living.
              </p>
              <p className="mt-2">
                describes the location as offering excellent connectivity and strategic positioning, with proximity to major highways, upcoming metro links, and a hub of retail, logistics and business opportunities. The tower is presented as a landmark in Dubai’s quickly expanding southern sector, rather than as a standalone price-led offer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Unit Types: Studio, 1 and 2 Bedroom Apartments
              </h2>
              <p className="mt-1.5">
                For buyers searching for a studio for sale Dubai South, a 1-bedroom apartment in Dubai South, or a 2-bedroom apartment in Dubai South, Altura at Waada offers three apartment types in one off-plan project.
              </p>
              <div className="mt-3 space-y-2.5">
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">Studio Apartment at Altura at Waada</h3>
                  <p className="mt-0.5">
                    The studio apartment at Altura at Waada is sized 400-442 sq ft, with prices from AED 460,000. It is the entry-level apartment type at Altura at Waada, with open-plan living, a fully equipped kitchenette and premium bathroom fittings.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">1 Bedroom Apartment at Altura at Waada</h3>
                  <p className="mt-0.5">
                    The 1-bedroom apartment at Altura at Waada is sized 744-757 sq ft, with a separate en-suite bedroom, a balcony in select layouts and a spacious living area. does not list a separate starting price for the 1-bedroom apartment on this page, so the price should be confirmed in writing.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-gold-dark">2 Bedroom Apartment at Altura at Waada</h3>
                  <p className="mt-0.5">
                    The 2-bedroom apartment at Altura at Waada is sized 1,130-1,277 sq ft, with a master en-suite, a secondary bedroom, a large kitchen, a balcony and open living space. does not list a separate starting price for the 2-bedroom apartment on this page, so the price should be confirmed in writing.
                  </p>
                </div>
              </div>
              <p className="mt-2.5">
                Altura at Waada floor plans are listed on by layout type and size, with a floor plan column shown for each layout. Buyers seeking Altura at Waada floor plans should request the detailed floor plan for their selected unit type, as layouts, sizes and prices can vary by unit and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Price and Booking Status
              </h2>
              <p className="mt-1.5">
                Altura at Waada price starts from AED 460,000 for a studio apartment. lists a price range of AED 460,000 to AED 1,244,000 for Altura. also states that prices, availability and purchase conditions may change frequently, so the latest price should be confirmed with a representative.
              </p>
              <p className="mt-2">
                An Altura at Waada booking is processed through the developer’s sales team, and the Altura at Waada price and Altura at Waada payment plan for the selected unit should be confirmed in writing before booking. A 4% government fee applies.
              </p>
              <p className="mt-2">
                Altura at Waada buyers should confirm the price for their selected unit and floor in writing, as prices can vary by unit, view and release.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                NOC and Approval Status
              </h2>
              <p className="mt-1.5">
                No NOC or approval statement is published on the page for Altura at Waada. Buyers should request the approval and documentation for Altura at Waada directly from BT Holdings or its authorised sales channel and confirm the current status for their specific unit before booking.
              </p>
              <p className="mt-2">
                Approval status should be verified as current at the time of booking, as documentation can be updated as a project moves through its phases.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Possession Timeline
              </h2>
              <p className="mt-1.5">
                Altura at Waada is an off-plan project with handover in April 2029. lists delivery in April 2029, expected completion on 12 April 2029, and Q2 2029 in the project description. Sale started on 13 April 2026 and construction started on 14 April 2026. Buyers should secure a documented handover schedule at the point of booking and confirm it in writing with the developer. Note: the developer’s project page showed handover in Q1 2029, which differs from the April 2029 date on.
              </p>
            </div>

            <div>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
                Altura at Waada Location in Waada, Dubai South
              </h2>
              <p className="mt-1.5">
                Altura at Waada is located in Waada, Dubai South, in the Waada by Bahria Town master community. lists Al Maktoum International Airport at 10 minutes, the Expo 2020 site at 15 minutes, Dubai Marina at 25 minutes, Palm Jumeirah at 30 minutes and Downtown Dubai at 35 minutes.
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
          </div>
        )}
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
                      className="block w-full rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white cursor-pointer select-none"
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
                      className="block w-full rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white cursor-pointer select-none"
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
