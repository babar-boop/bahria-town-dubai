"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECT_DETAIL_URL } from "../data";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FaqSchema from "../components/FaqSchema";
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
  "A lifestyle ecosystem, not just houses",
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

const ABOUT_FAQS = [
  {
    q: "1. What facilities are planned within a Bahria Town community?",
    a: "Bahria Town communities are planned so that homes, schools, healthcare, retail, parks and places of worship are designed together from day one. The aim is for residents to have everyday essentials close by.",
  },
  {
    q: "2. What is the philosophy behind Bahria Town’s communities?",
    a: "The philosophy is complete infrastructure, generous green space and amenities within walking distance. The same approach that shaped Pakistan’s most recognised neighbourhoods is now being applied in Dubai.",
  },
  {
    q: "3. What does “a lifestyle ecosystem, not just houses” mean?",
    a: "It means Bahria Town doesn’t only build homes. It plans the surrounding environment too, including retail, leisure, education and healthcare, so daily life is supported inside the community.",
  },
  {
    q: "4. What benefits does Bahria Town Dubai offer investors?",
    a: "The page highlights tax-free investment benefits, flexible payment plans and long-term growth potential. It also points to the strength of a proven brand entering one of the world’s most dynamic property markets.",
  },
  {
    q: "5. Does Bahria Town Dubai have a global presence?",
    a: "Yes. Bahria Town describes itself as a brand with a global presence, with 20+ years of excellence and 30+ iconic communities. Bahria Town Dubai is its expansion into the Dubai market.",
  },
  {
    q: "6. How can I speak to someone about Bahria Town Dubai?",
    a: "You can request a call, make an appointment or register your interest through the website. You can also use the phone or WhatsApp number on the page, or download the brochure first. A broker will contact you the same day you submit a request.",
  },
];

export default function About() {
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? [] : [idx]));
  };

  const indexedFaqs = ABOUT_FAQS.map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);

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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-32 sm:pt-24">
          <p className="flex items-center gap-3 text-[13px] font-medium tracking-[0.22em] text-white/90">
            <span className="inline-block h-2 w-2 rounded-full bg-white" />
            DUBAI SOUTH &middot; BT PROPERTIES
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[36px] leading-[1.06] text-white sm:mt-6 sm:text-[52px] lg:text-[76px]">
            About BT Dubai
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:mt-6 sm:text-base">
            Explore high ROI properties in Dubai with tax-free investment benefits and flexible
            payment plans designed for long-term growth and financial security.
          </p>
        </div>
      </header>

      {/* ================================ STATS =============================== */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`min-w-0 px-3 py-5 text-center sm:px-6 lg:py-2 lg:text-left ${i % 2 === 1 ? "max-lg:border-l max-lg:border-stone-300" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-stone-300" : ""} ${i > 0 ? "lg:border-l lg:border-stone-300" : ""}`}
            >
              <p className="text-[30px] min-[400px]:text-[38px] font-bold leading-none text-gold sm:text-[48px] lg:text-[52px]">{s.num}</p>
              <p className="mt-3 text-[13.5px] text-ink sm:text-[15px]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================= OUR STORY ============================== */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2">
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/about-arch.jpg"
                alt="The grand entrance arch of a Bahria Town master-planned community"
                width={1920}
                height={1280}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 max-w-[calc(100%-2rem)] rounded-2xl bg-white px-5 py-3.5 shadow-xl ring-1 ring-black/5 sm:left-8 sm:px-6 sm:py-4">
              <p className="text-[14px] font-semibold sm:text-[15px]">Master-Planned Communities</p>
            </div>
          </div>
          <div className="min-w-0 pt-4 lg:pt-0">
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Our Story</p>
            <h2 className="mt-3 font-display text-[32px] leading-tight text-gold sm:text-[46px]">
              A Trusted Global Brand
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              Bahria Town is one of <strong className="font-semibold text-ink">South Asia&rsquo;s leading developers</strong>,
              known for delivering large-scale, master-planned communities with modern infrastructure,
              lifestyle amenities and strong investment value.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
              For over two decades, the brand has reshaped how people live, building complete cities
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
      <section className="bg-bark py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-white/80">BT in Dubai</p>
            <h2 className="mt-3 font-display text-[32px] leading-tight sm:text-[46px]">
              Bahria Town in Dubai
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/85">
              Bringing its expertise in master planning and community development to Dubai,{" "}
              <a
                href="/"
                className="font-semibold text-gold-light underline decoration-gold-light/60 underline-offset-4 transition hover:text-white hover:decoration-white"
              >
                Bahria By BT Properties
              </a>{" "}
              is set to deliver a modern, integrated lifestyle community for residents and investors.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">
              The same philosophy that built Pakistan&rsquo;s most recognised neighbourhoods, with complete
              infrastructure, generous green space and amenities within walking distance, now takes shape
              in one of the world&rsquo;s most dynamic property markets.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-white/25 pt-8 sm:grid-cols-3 sm:gap-6">
              {BT_PILLARS.map((p, i) => (
                <div
                  key={p.title}
                  className={`min-w-0 ${i > 0 ? "max-sm:border-t max-sm:border-white/20 max-sm:pt-5 sm:border-l sm:border-white/25 sm:pl-6" : ""}`}
                >
                  <h3 className="text-[15px] font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/75">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/about-villa-street.jpg"
                alt="Villa community street in Bahria Town Dubai — Waada, Dubai South"
                width={1920}
                height={1280}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 max-w-[calc(100%-2rem)] rounded-2xl bg-white px-5 py-3.5 shadow-xl ring-1 ring-black/5 sm:left-8 sm:px-6 sm:py-4">
              <p className="text-[14px] font-semibold text-stone-500 sm:text-[15px]">Bahria Town Dubai, Villa Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BT IN DUBAI — CORRECTED (PDF said British Telecom) ============ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2">
          <div className="min-w-0 overflow-hidden rounded-3xl">
            <Image
              src="/images/about-villa-dusk.jpg"
              alt="Modern villa at dusk in Bahria Town Dubai — Waada, Dubai South"
              width={2450}
              height={1400}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-[32px] leading-tight text-gold sm:text-[46px]">BT In Dubai</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              BT stands for <strong className="font-semibold text-ink">Bahria Town</strong>. In Dubai,{" "}
              <strong className="font-semibold text-ink">BT Properties</strong>, the developer behind
              Waada, brings the brand&rsquo;s master-planning expertise to Dubai South: a modern,
              integrated community of apartments, townhouses and villas, with a 70/30 payment plan and
              handover from Q4 2028.
            </p>
          </div>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={ABOUT_FAQS} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-bark px-4 py-10 sm:rounded-3xl sm:px-12 sm:py-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image src="/images/about-villa-front.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">FAQS</span>
                <h2 className="mt-4 font-display text-[30px] leading-tight text-white sm:mt-5 sm:text-[46px]">Frequently asked questions</h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  Find answers to the most common questions about Bahria Town Dubai, including its
                  location, properties, amenities, investment potential, and payment plans.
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
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-4 text-left shadow transition hover:bg-white sm:p-5"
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
