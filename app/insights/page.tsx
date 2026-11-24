/* Insights listing page (/insights) from Market_Insights.pdf.
   The PDF carried only titles + dates — no article bodies. All seven
   articles were WRITTEN for this site in app/data.ts (ARTICLES) from
   verified Waada / Dubai South facts only. Every card links to its real
   article page (/insights/<slug>). SEO blocks are the shared copy used on
   the other pages. */
"use client";

import { useState } from "react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import LeadForm from "../components/LeadForm";
import { ARTICLES, FAQS, PROJECT_DETAIL_URL } from "../data";

const featured = ARTICLES[0];
const side = ARTICLES.slice(1, 4);
const latest = ARTICLES.slice(4);

export default function InsightsPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showMoreSizes, setShowMoreSizes] = useState(false);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-towers.jpg"
            alt="Aerial view of Dubai South — Bahria Town Dubai"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 sm:pt-20">
          <h1 className="font-display text-[56px] leading-[1.05] text-white sm:text-[84px]">
            Market Insight
            <br />
            &amp; Updates
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/90">
            Explore high ROI properties in Dubai with tax-free investment benefits and flexible payment
            plans designed for long-term growth and financial security.
          </p>
        </div>
      </header>

      {/* ====================== FEATURED + SIDE ARTICLES ====================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
          <a
            href={`/insights/${featured.slug}`}
            className="group relative block overflow-hidden rounded-3xl shadow-lg"
          >
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              width={1200}
              height={700}
              className="h-[420px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[480px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-ink">
                {featured.category}
              </span>
              <h2 className="mt-4 font-display text-[30px] leading-tight text-white sm:text-[40px]">
                {featured.title}
              </h2>
              <p className="mt-2 max-w-lg text-[15px] text-white/85">{featured.excerpt}</p>
              <p className="mt-3 text-[13px] text-white/70">{featured.date}</p>
            </div>
          </a>

          <div className="grid gap-5">
            {side.map((a) => (
              <a
                key={a.slug}
                href={`/insights/${a.slug}`}
                className="group flex items-center gap-5 rounded-3xl border border-stone-200 p-4 shadow-sm transition hover:border-gold hover:shadow-md"
              >
                <Image
                  src={a.image}
                  alt={a.imageAlt}
                  width={220}
                  height={160}
                  className="h-[110px] w-[150px] shrink-0 rounded-2xl object-cover"
                />
                <span>
                  <span className="block font-display text-[19px] leading-snug group-hover:text-gold-dark">
                    {a.title}
                  </span>
                  <span className="mt-2 block text-[13px] text-stone-500">{a.date}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =========================== LATEST ARTICLES ========================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <h2 className="font-display text-[32px] sm:text-[38px]">Latest Articles</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latest.map((a) => (
            <a
              key={a.slug}
              href={`/insights/${a.slug}`}
              className="group overflow-hidden rounded-3xl border border-stone-200 shadow-sm transition hover:border-gold hover:shadow-md"
            >
              <Image
                src={a.image}
                alt={a.imageAlt}
                width={800}
                height={450}
                className="h-[210px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="block p-6">
                <span className="block font-display text-[21px] leading-snug group-hover:text-gold-dark">
                  {a.title}
                </span>
                <span className="mt-3 block text-[13px] text-stone-500">{a.date}</span>
              </span>
            </a>
          ))}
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
