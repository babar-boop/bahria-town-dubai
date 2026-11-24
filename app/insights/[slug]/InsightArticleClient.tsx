/* Article detail page. Body is written from verified Waada / Dubai South
   facts only (see ARTICLES in app/data.ts) — no DLD figures, no resale or
   yield claims. */
"use client";

import { useState } from "react";
import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import LeadForm from "../../components/LeadForm";
import { FAQS, PROJECT_DETAIL_URL, type Article } from "../../data";

export default function InsightArticleClient({ a, related }: { a: Article; related: Article[] }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-white text-ink">
      <header className="relative">
        <div className="absolute inset-0">
          <Image src={a.image} alt={a.imageAlt} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/45" />
        </div>

        <SiteHeader
          homePrefix="/"
          onProjectSelect={(key) => {
            if (key) window.location.href = PROJECT_DETAIL_URL[key];
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-14 text-center sm:px-6">
          <p className="text-[13px] uppercase tracking-[0.2em] text-white/80">
            <a href="/" className="hover:text-white">Home</a>
            {"  /  "}
            <a href="/insights" className="hover:text-white">Insights</a>
            {"  /  "}
            <span className="text-white">{a.category}</span>
          </p>
          <h1 className="mt-6 font-display text-[40px] leading-[1.1] text-white sm:text-[56px]">{a.title}</h1>
          <p className="mt-5 text-[17px] leading-relaxed text-white/90">{a.excerpt}</p>
          <p className="mt-4 text-[13px] uppercase tracking-[0.16em] text-white/70">{a.date}</p>
        </div>
      </header>

      {/* ============================== ARTICLE =============================== */}
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        {a.sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="font-display text-[28px] leading-tight sm:text-[32px]">{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-[16px] leading-relaxed text-stone-600">
                {p}
              </p>
            ))}
          </section>
        ))}

        <div className="mt-12 rounded-2xl border border-gold/40 bg-cream p-6 sm:p-8">
          <h3 className="font-display text-[24px]">See the community for yourself</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-stone-600">
            Browse the eight residences on sale, the Dubai South master plan, or ask the team for the
            latest prices and payment schedules.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="/properties"
              className="rounded-full bg-gold px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-gold-dark"
            >
              View properties
            </a>
            <a
              href="/master-plan"
              className="rounded-full border border-gold px-6 py-2.5 text-[14px] font-semibold text-gold-dark hover:bg-gold-light"
            >
              View the master plan
            </a>
            <a
              href="#contact"
              className="rounded-full border border-stone-300 px-6 py-2.5 text-[14px] font-semibold text-ink hover:border-gold"
            >
              Ask the team
            </a>
          </div>
        </div>
      </article>

      {/* ========================== MORE INSIGHTS ============================ */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-[32px]">More insights</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((r) => (
            <a
              key={r.slug}
              href={`/insights/${r.slug}`}
              className="group overflow-hidden rounded-3xl border border-stone-200 shadow-sm transition hover:border-gold hover:shadow-md"
            >
              <Image
                src={r.image}
                alt={r.imageAlt}
                width={800}
                height={450}
                className="h-[210px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="block p-6">
                <span className="block font-display text-[21px] leading-snug group-hover:text-gold-dark">
                  {r.title}
                </span>
                <span className="mt-3 block text-[13px] text-stone-500">{r.date}</span>
              </span>
            </a>
          ))}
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
