"use client";

import Image from "next/image";
import { useState } from "react";
import { FAQS, PROJECT_DETAIL_URL } from "../data";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import LeadForm from "../components/LeadForm";

/* About Us page — built from the Figma PDF (About_Us.pdf, 17 Nov 2026),
   same design system as the home page: Inria Serif headings, gold #b9976b,
   bark #7c6b57, cream #faf8f5, pill nav + official logo.
   One correction vs the PDF: its "BT In Dubai" block claimed BT stands for
   British Telecom — that is wrong. BT here is Bahria Town, and the block
   below says so with verified facts (Waada by BT Properties, Dubai South,
   70/30 plan, handover from Q4 2028). */

const STATS = [
  { num: "20+", label: "Years of Excellence" },
  { num: "30+", label: "Iconic Communities" },
  { num: "Millions+", label: "Residents" },
  { num: "Global", label: "Presence" },
];

const STORY_POINTS = [
  "Large-scale master planning, delivered end to end",
  "Modern infrastructure beneath every community",
  "A lifestyle ecosystem — not just houses",
];

const BT_PILLARS = [
  {
    title: "Master-Planned",
    desc: "Every road, park and plot positioned as part of one complete plan.",
  },
  {
    title: "Integrated Lifestyle",
    desc: "Retail, schools, healthcare and leisure woven into daily life.",
  },
  {
    title: "Investment Value",
    desc: "A proven brand entering Dubai with long-term growth in focus.",
  },
];

export default function About() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showMoreSizes, setShowMoreSizes] = useState(false);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-masterplan.jpg"
            alt="Aerial view of the Waada master community — Bahria Town Dubai, Dubai South"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-32 pt-20 sm:px-6 sm:pt-24">
          <p className="flex items-center gap-3 text-[13px] font-medium tracking-[0.22em] text-white/90">
            <span className="inline-block h-2 w-2 rounded-full bg-white" />
            DUBAI SOUTH &middot; BT PROPERTIES
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-[52px] leading-[1.02] text-white sm:text-[76px]">
            About BT Dubai
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-base">
            Explore high ROI properties in Dubai with tax-free investment benefits and flexible
            payment plans designed for long-term growth and financial security.
          </p>
        </div>
      </header>

      {/* ================================ STATS =============================== */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-12 sm:px-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`px-6 py-2 text-center lg:text-left ${i > 0 ? "border-l border-stone-300" : ""} ${i === 2 ? "max-lg:border-l-0 max-lg:border-t max-lg:pt-8" : ""} ${i === 3 ? "max-lg:border-t max-lg:pt-8" : ""}`}
            >
              <p className="text-[44px] font-bold leading-none text-gold sm:text-[52px]">{s.num}</p>
              <p className="mt-3 text-[15px] text-ink">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================= OUR STORY ============================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/about-arch.jpg"
                alt="The grand entrance arch of a Bahria Town master-planned community"
                width={1920}
                height={1280}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white px-6 py-4 shadow-xl ring-1 ring-black/5 sm:left-8">
              <p className="text-[15px] font-semibold">Master-Planned Communities</p>
            </div>
          </div>
          <div className="pt-4 lg:pt-0">
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Our Story</p>
            <h2 className="mt-3 font-display text-[38px] leading-tight text-gold sm:text-[46px]">
              A Trusted Global Brand
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              Bahria Town is one of <strong className="font-semibold text-ink">South Asia&rsquo;s leading developers</strong>,
              known for delivering large-scale, master-planned communities with modern infrastructure,
              lifestyle amenities and strong investment value.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
              For over two decades, the brand has reshaped how people live — building complete cities
              within cities, where homes, schools, healthcare, retail, parks and places of worship are
              planned together from day one.
            </p>
            <ul className="mt-6 space-y-3">
              {STORY_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============================ BT IN DUBAI ============================= */}
      <section className="bg-bark py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-white/80">BT in Dubai</p>
            <h2 className="mt-3 font-display text-[38px] leading-tight sm:text-[46px]">
              Bahria Town in Dubai
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/85">
              Bringing its expertise in master planning and community development to Dubai,{" "}
              <strong className="font-semibold text-white">Bahria Town Dubai</strong> is set to deliver a
              modern, integrated lifestyle community for residents and investors.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">
              The same philosophy that built Pakistan&rsquo;s most recognised neighbourhoods — complete
              infrastructure, generous green space and amenities within walking distance — now takes shape
              in one of the world&rsquo;s most dynamic property markets.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/25 pt-8">
              {BT_PILLARS.map((p, i) => (
                <div key={p.title} className={i > 0 ? "border-l border-white/25 pl-6" : ""}>
                  <h3 className="text-[15px] font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/75">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/about-villa-street.jpg"
                alt="Villa community street in Bahria Town Dubai — Waada, Dubai South"
                width={1920}
                height={1280}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white px-6 py-4 shadow-xl ring-1 ring-black/5 sm:left-8">
              <p className="text-[15px] font-semibold text-stone-500">Bahria Town Dubai — Villa Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BT IN DUBAI — CORRECTED (PDF said British Telecom) ============ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <Image
              src="/images/about-villa-dusk.jpg"
              alt="Modern villa at dusk in Bahria Town Dubai — Waada, Dubai South"
              width={2450}
              height={1400}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-[38px] leading-tight text-gold sm:text-[46px]">BT In Dubai</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              BT stands for <strong className="font-semibold text-ink">Bahria Town</strong>. In Dubai,{" "}
              <strong className="font-semibold text-ink">BT Properties</strong> — the developer behind
              Waada — brings the brand&rsquo;s master-planning expertise to Dubai South: a modern,
              integrated community of apartments, townhouses and villas, with a 70/30 payment plan and
              handover from Q4 2028.
            </p>
          </div>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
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
