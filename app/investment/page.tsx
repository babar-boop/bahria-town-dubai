/* Investment page (/investment) from Investment.pdf.
   REAL-DATA decisions (authentic-data rule):
   - Stats strip: PDF's "7.5% AVERAGE NET YIELD" and "20K+ GLOBAL INVESTORS"
     are NOT published — Waada is off-plan with no rental history and no
     source for the investor count. Replaced with real figures: AED 460,000
     entry price and the 70/30 plan. Kept: 0% capital gains tax (UAE has no
     capital gains tax on property) and 10YR Golden Visa (UAE property route).
   - Reason 01's description in the PDF repeats 08's flights text (a Figma
     copy error) — fixed to the actual zero-tax copy. Reason 04's "20–30%
     appreciation in key zones" is dropped and replaced with the real
     off-plan advantage (launch prices, handover from Q4 2028, 30% after
     handover). Reason 02's yield claim is reframed around the verifiable
     demand driver (500,000 planned jobs in Dubai South).
   - The 6 identical DAMAC Island 2 cards (EMAAR, 30/70, Q1 2030, AED
     3,550,000) are replaced with the 8 real Waada residences.
   - Golden Visa: AED 2M threshold (UAE property route); the 4 qualifying
     Waada residences are computed from PRICE_CARDS (GOLDEN_VISA_QUALIFYING
     in data.ts); smaller residences can be combined to reach AED 2M. */
"use client";

import { useState } from "react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import LeadForm from "../components/LeadForm";
import {
  FAQS,
  PRICE_CARDS,
  CARD_DETAIL_URL,
  GOLDEN_VISA_QUALIFYING,
  PROJECT_DETAIL_URL,
} from "../data";

const STATS = [
  { big: "0%", label: "Capital gains tax" },
  { big: "AED 460,000", label: "Entry price from" },
  { big: "10YR", label: "Golden Visa" },
  { big: "70/30", label: "Payment plan" },
];

const REASONS: { n: string; icon: React.ReactNode; title: string; desc: string }[] = [
  {
    n: "01",
    icon: <span className="text-[18px] font-bold">%</span>,
    title: "Zero-Tax Investment",
    desc: "No income tax and no capital gains tax on property in Dubai.",
  },
  {
    n: "02",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M3 11l9-8 9 8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "High Rental Returns",
    desc: "Rental demand driven by Dubai South's 500,000 planned jobs and its airport, logistics and business districts.",
  },
  {
    n: "03",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M3 17l6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 7h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Proven Capital Appreciation",
    desc: "A new launch in a 145 sq km city planned for around one million residents — demand is built into the plan.",
  },
  {
    n: "04",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M3 21h18M5 21V8l7-5 7 5v13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Off-Plan Advantage",
    desc: "Buy at launch prices with handover from Q4 2028 — and pay 30% of the price after you receive the keys.",
  },
  {
    n: "05",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
      </svg>
    ),
    title: "Flexible Investment Plans",
    desc: "The 70/30 plan — 10% on booking, 55% during construction, 5% on handover, 30% post-handover over two years.",
  },
  {
    n: "06",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" strokeLinecap="round" />
      </svg>
    ),
    title: "Global Business & Lifestyle Hub",
    desc: "Invest in a city that attracts professionals, entrepreneurs, tourists and residents from around the world every year.",
  },
  {
    n: "07",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6l8-3z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Safe & Transparent Market",
    desc: "Invest with confidence in a government-regulated real estate sector built to protect buyers and investors.",
  },
  {
    n: "08",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "High Accessibility",
    desc: "The city has direct flights from all the major cities in the world.",
  },
];

export default function InvestmentPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showMoreSizes, setShowMoreSizes] = useState(false);
  const [guide, setGuide] = useState({ name: "", phone: "", email: "" });
  const [guideSent, setGuideSent] = useState(false);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-community-pool.jpg"
            alt="Community pool at Waada — Bahria Town Dubai"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="pt-4">
              <h1 className="font-display text-[56px] leading-[1.05] text-white sm:text-[76px]">
                Invest in
                <br />
                Dubai Real Estate
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/90">
                Explore high ROI properties in Dubai with tax-free investment benefits and flexible
                payment plans designed for long-term growth and financial security.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-ink shadow hover:bg-gold-light"
              >
                Get Price List Instantly
              </a>
            </div>

            <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
              {guideSent ? (
                <div className="py-10 text-center">
                  <p className="font-display text-[30px] leading-tight">Thank you, {guide.name}.</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
                    Your request is in. Our team will send you the investor guide and the latest offers
                    shortly.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-[26px] leading-tight">Register Your Interest</h2>
                  <p className="mt-2 text-[14px] text-stone-500">
                    Get the investor guide and latest offers.
                  </p>
                  <form
                    className="mt-6 space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (guide.name.trim() && guide.phone.trim() && guide.email.trim()) setGuideSent(true);
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Full name"
                      required
                      value={guide.name}
                      onChange={(e) => setGuide({ ...guide, name: e.target.value })}
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3.5 text-[15px] outline-none focus:border-gold"
                    />
                    <input
                      type="tel"
                      placeholder="Phone number"
                      required
                      value={guide.phone}
                      onChange={(e) => setGuide({ ...guide, phone: e.target.value })}
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3.5 text-[15px] outline-none focus:border-gold"
                    />
                    <input
                      type="email"
                      placeholder="Email address"
                      required
                      value={guide.email}
                      onChange={(e) => setGuide({ ...guide, email: e.target.value })}
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3.5 text-[15px] outline-none focus:border-gold"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gold py-4 text-[15px] font-bold text-white hover:bg-gold-dark"
                    >
                      Get Investment Guide
                    </button>
                  </form>
                  <p className="mt-4 text-center text-[12px] text-stone-400">
                    By submitting you agree to be contacted by our team.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ============================= STATS STRIP ============================ */}
      <section className="border-b border-stone-200">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-12 sm:px-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`text-center ${i > 0 ? "lg:border-l lg:border-stone-300" : ""}`}
            >
              <p className="font-display text-[36px] leading-none text-gold sm:text-[44px]">{s.big}</p>
              <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.14em] text-stone-600">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================== WHY DUBAI / 8 REASONS =================== */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-masterplan.jpg"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-bark/85" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-display text-[38px] leading-tight text-white sm:text-[52px]">
            Why Dubai Is the World&rsquo;s Most
            <br />
            <span className="text-gold-light">Secure Investment Market.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-center text-[16px] leading-relaxed text-white/85">
            No income tax. No capital gains. Government-regulated escrow on every purchase. A legal
            framework built entirely to protect the investor.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((r) => (
              <div key={r.n} className="rounded-2xl bg-white p-6 shadow-lg">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-gold-dark">
                    {r.icon}
                  </span>
                  <span className="font-display text-[20px] text-gold">{r.n}</span>
                </div>
                <h3 className="mt-5 font-display text-[21px] leading-snug">{r.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-stone-500">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= WAADA RESIDENCES =========================== */}
      <section id="properties-for-sale" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-center font-display text-[38px] leading-tight sm:text-[46px]">
          Find Your Perfect <span className="text-gold">Dubai South Villa</span>
        </h2>
        <p className="mt-4 text-center text-[16px] text-stone-600">
          Villas &amp; Apartments across Dubai&rsquo;s most desirable neighborhoods.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRICE_CARDS.map((c) => (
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
                <p className="mt-1 font-display text-[24px] uppercase leading-tight">{c.title}</p>
                <p className="mt-1 text-[13px] text-white/85">&bull; Waada, Dubai South</p>
                <div className="mt-4 flex items-end justify-between border-t border-white/40 pt-4 text-[13px]">
                  <span>
                    <span className="block text-white/75">Plan</span>
                    <strong className="mt-0.5 block text-[16px]">70/30</strong>
                  </span>
                  <span>
                    <span className="block text-white/75">Handover</span>
                    <strong className="mt-0.5 block text-[15px]">{c.handover}</strong>
                  </span>
                  <span className="text-right">
                    <span className="block text-white/75">From</span>
                    <strong className="mt-0.5 block text-[15px]">AED {c.priceAed.toLocaleString("en-US")}</strong>
                  </span>
                </div>
                <a
                  href={CARD_DETAIL_URL[PRICE_CARDS.indexOf(c)]}
                  className="mt-4 block rounded-lg bg-white py-3 text-center text-[14px] font-semibold text-bark transition hover:bg-gold-light"
                >
                  View Project
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="/properties"
            className="inline-block rounded-full border border-gold px-8 py-3 text-[14px] font-semibold text-gold-dark hover:bg-gold-light"
          >
            View all properties &rarr;
          </a>
        </div>
      </section>

      {/* ============================ GOLDEN VISA ============================= */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-[38px] leading-tight sm:text-[46px]">
              Invest in Dubai.
              <br />
              <span className="text-gold">Unlock Golden Visa Benefits.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-stone-600">
              Invest in qualifying real estate and unlock the opportunity to obtain a UAE Golden Visa,
              offering long-term residency, family sponsorship, and the freedom to live, work, and invest
              in one of the world&rsquo;s most dynamic economies.
            </p>
            <div className="mt-8 rounded-2xl border border-stone-200 bg-cream p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Waada residences that qualify — AED 2M+
              </h3>
              <ul className="mt-4 space-y-3">
                {GOLDEN_VISA_QUALIFYING.map((g) => (
                  <li key={g.name} className="flex items-center justify-between gap-3 border-b border-stone-200 pb-3 text-[14.5px] last:border-0 last:pb-0">
                    <span>
                      <strong>{g.name}</strong>
                      <span className="text-stone-500"> · {g.project}</span>
                    </span>
                    <strong className="shrink-0">AED {g.priceAed.toLocaleString("en-US")}</strong>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] leading-relaxed text-stone-500">
                Smaller residences can be combined to reach AED 2 million — for example, a 1-bedroom
                apartment (AED 847,000) and a 2-bedroom apartment (AED 1,220,000) together come to AED
                2,067,000.
              </p>
            </div>
            <p className="mt-4 text-[12.5px] text-stone-400">
              *Eligibility depends on prevailing UAE regulations — confirm with our team before you buy.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7">
              <p className="font-display text-[52px] leading-none text-gold">01</p>
              <h3 className="mt-5 text-[19px] font-bold leading-snug">AED 2 Million Investment</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-stone-600">
                Qualify for the UAE Golden Visa through eligible property investments starting from AED 2
                million.*
              </p>
              <ul className="mt-5 space-y-3 text-[14px] leading-relaxed text-stone-600">
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Off-plan and completed properties may qualify</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Single or multiple properties can be combined</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Opportunity to secure long-term UAE residency</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7">
              <p className="font-display text-[52px] leading-none text-gold">02</p>
              <h3 className="mt-5 text-[19px] font-bold leading-snug">10-Year Renewable Residency</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-stone-600">
                Enjoy long-term residency with the flexibility to renew your Golden Visa upon meeting
                applicable requirements.
              </p>
              <ul className="mt-5 space-y-3 text-[14px] leading-relaxed text-stone-600">
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Long-term stability and peace of mind</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />No need for a local sponsor</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Renewable subject to prevailing regulations</li>
              </ul>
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
