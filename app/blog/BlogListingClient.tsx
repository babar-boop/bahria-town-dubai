"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import Breadcrumb from "../components/Breadcrumb";
import FaqSchema from "../components/FaqSchema";
import LeadForm from "../components/LeadForm";
import { PROJECT_DETAIL_URL } from "../data";
import { fetchLiveBlogListClient, type BlogPost } from "../lib/blogClientApi";

const BLOG_FAQS = [
  {
    q: "1. What is covered in the Market Insight & Updates section?",
    a: "This section brings together articles on Dubai real estate and the Waada community, including market outlooks, quarterly updates, payment plan guides, investment reasons, community plans and lifestyle features. New articles are added regularly, so it is a good place to follow the market.",
  },
  {
    q: "2. Why is Waada in Dubai South gaining attention from buyers?",
    a: "Waada is a new master-planned community by BT Properties in Dubai South, offering apartments, townhouses and villas in a district that is still developing. Its green spaces, planned amenities and flexible payment plans are common reasons buyers and investors are looking at it. Our \"Why It Is Gaining Momentum\" article covers this in more detail.",
  },
  {
    q: "3. How can I understand the payment plans for off-plan properties in Waada?",
    a: "Off-plan properties in Waada usually come with structured plans that spread payments across booking, construction and after handover. Our Payment Plan Guide for Investors explains how these plans work and what to check before you commit. Terms can change with each release, so always confirm the latest plan with the sales team.",
  },
  {
    q: "4. Where can I find the latest Dubai real estate market update?",
    a: "Our quarterly market updates, including the Q4 2026 report, summarise demand, activity and trends across Dubai. You can find them in the Latest Articles section of this page. For a forward-looking view, the Market Outlook 2026 report looks at demand, pricing and growth potential.",
  },
  {
    q: "5. What are the main reasons to invest in Waada?",
    a: "Common reasons include an early-stage community in a growing district, a choice of apartments, townhouses and villas, flexible payment plans and strong connectivity in Dubai South. Our Top 5 Reasons to Invest article explains each in detail. As with any investment, review the details and consult a qualified adviser before you decide.",
  },
  {
    q: "6. What is the long-term vision for the Waada community?",
    a: "Waada is planned as a complete neighbourhood, with homes, parks, retail, schools and healthcare brought together in one connected community. The Community Vision & Development Plans article explains the master plan and how the community is expected to develop, including future phases.",
  },
  {
    q: "7. What lifestyle and amenities can residents expect?",
    a: "Waada is planned with parks and green spaces, swimming pools, walking and cycling paths, security and maintenance services, and access to retail, schools and healthcare. Our Lifestyle & Amenities article gives a closer look at everyday life in the community.",
  },
  {
    q: "8. Is investing in Dubai property tax-free?",
    a: "Dubai is known for not charging personal income tax on property rental income, and our insights highlight this as part of the city's investment appeal. Rules and fees can still apply, such as registration fees and service charges, and regulations can change. Check current rules with a qualified adviser before investing.",
  },
  {
    q: "9. How often are new articles and market reports published?",
    a: "New insights are added regularly, typically covering market updates, investment guides and community news. Articles are dated, so you can see which ones are most recent. To get alerts when new content or new property releases are published, you can register your interest through the contact form.",
  },
  {
    q: "10. How can I speak to a specialist about properties in Waada?",
    a: "You can request a call, book a viewing or ask for the latest price list through the contact form on this page. A broker will get in touch to explain available units, payment plans and the booking process.",
  },
];

export default function BlogListingClient({ posts }: { posts: BlogPost[] }) {
  const [livePosts, setLivePosts] = useState<BlogPost[]>(posts);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  useEffect(() => {
    let active = true;
    fetchLiveBlogListClient().then((fresh) => {
      if (active && fresh && fresh.length > 0) {
        setLivePosts(fresh);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? [] : [idx]));
  };

  const featured = livePosts[0];
  const side = livePosts.slice(1, 4);
  const latest = livePosts.slice(4, 10);

  const indexedFaqs = BLOG_FAQS.map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);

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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          <h1 className="font-display text-[36px] leading-[1.08] text-white sm:text-[56px] lg:text-[84px]">
            Market Insight
            <br />
            &amp; Updates
          </h1>
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-white/90 sm:mt-6 sm:text-[17px]">
            Explore high ROI properties in Dubai with tax-free investment benefits and flexible payment
            plans designed for long-term growth and financial security.
          </p>
        </div>
      </header>

      <Breadcrumb items={[{ label: "Blogs" }]} />

      {/* ====================== FEATURED + SIDE ARTICLES ====================== */}
      {featured && (
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10">
          <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
            <a
              href={`/blog/${featured.slug}`}
              className="group relative block min-w-0 overflow-hidden rounded-3xl shadow-lg"
            >
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                width={1200}
                height={700}
                className="h-[380px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[480px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-ink">
                  {featured.category}
                </span>
                <h2 className="mt-3 font-display text-[22px] leading-tight text-white sm:mt-4 sm:text-[34px] lg:text-[40px]">
                  {featured.title}
                </h2>
                <p className="mt-2 line-clamp-2 max-w-lg text-[14px] text-white/85 sm:text-[15px]">{featured.excerpt}</p>
                <p className="mt-2.5 text-[12.5px] text-white/70 sm:mt-3 sm:text-[13px]">{featured.date}</p>
              </div>
            </a>

            <div className="grid min-w-0 gap-5">
              {side.map((a) => (
                <a
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="group flex flex-col gap-3.5 rounded-3xl border border-stone-200 p-3.5 shadow-sm transition hover:border-gold hover:shadow-md min-[420px]:flex-row min-[420px]:items-center sm:gap-5 sm:p-4"
                >
                  <Image
                    src={a.image}
                    alt={a.imageAlt}
                    width={220}
                    height={160}
                    className="h-[160px] w-full shrink-0 rounded-2xl object-cover min-[420px]:h-[100px] min-[420px]:w-[125px] sm:h-[110px] sm:w-[150px]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-display text-[17px] leading-snug group-hover:text-gold-dark sm:text-[19px]">
                      {a.title}
                    </span>
                    <span className="mt-2 block text-[13px] text-stone-500">{a.date}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================== LATEST ARTICLES ========================== */}
      {latest.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-[32px] sm:text-[38px]">Latest Articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latest.map((a) => (
              <a
                key={a.slug}
                href={`/blog/${a.slug}`}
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
      )}

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={BLOG_FAQS} />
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

