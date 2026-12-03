"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import Breadcrumb from "../../components/Breadcrumb";
import FaqSchema from "../../components/FaqSchema";
import LeadForm from "../../components/LeadForm";
import {
  ListingAlertsModal,
  ListingSidebarCards,
  MobileSidebarSection,
  useListingAlertsModal,
} from "../../components/ListingAlertsSidebar";
import { PROJECT_DETAIL_URL } from "../../data";
import {
  fetchLiveBlogDetailClient,
  fetchLiveBlogListClient,
  type BlogPost,
} from "../../lib/blogClientApi";

export default function BlogArticleClient({
  slug,
  initialArticle,
  initialRelated,
}: {
  slug: string;
  initialArticle: BlogPost | null;
  initialRelated: BlogPost[];
}) {
  const [a, setA] = useState<BlogPost | null>(initialArticle);
  const [related, setRelated] = useState<BlogPost[]>(initialRelated);
  const [loading, setLoading] = useState(!initialArticle);
  const [openFaq, setOpenFaq] = useState(0);
  const { dialogRef: alertDialogRef, openNonce, openAlertModal } = useListingAlertsModal();

  useEffect(() => {
    let active = true;
    Promise.all([fetchLiveBlogDetailClient(slug), fetchLiveBlogListClient()])
      .then(([freshDetail, freshList]) => {
        if (!active) return;
        if (freshDetail) {
          setA(freshDetail);
          if (freshDetail.metaTitle) document.title = freshDetail.metaTitle;
        }
        if (freshList) {
          setRelated(freshList.filter((x) => x.slug !== slug).slice(0, 3));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (!a) {
    return (
      <main className="min-h-screen bg-white text-ink">
        <SiteHeader
          homePrefix="/"
          onProjectSelect={(key) => {
            if (key) window.location.href = PROJECT_DETAIL_URL[key];
          }}
        />
        <div className="mx-auto max-w-2xl px-4 py-28 text-center">
          {loading ? (
            <p className="text-[16px] text-stone-600">Loading article...</p>
          ) : (
            <>
              <h1 className="font-display text-[36px] text-ink">Article not found</h1>
              <p className="mt-3 text-[15px] text-stone-600">
                The blog post you are looking for could not be loaded.
              </p>
              <a
                href="/blog"
                className="mt-6 inline-block rounded-full bg-gold px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-gold-dark"
              >
                Back to Blog
              </a>
            </>
          )}
        </div>
        <SiteFooter />
      </main>
    );
  }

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

        <div className="relative z-10 mx-auto max-w-4xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pb-24 sm:pt-14">
          <h1 className="font-display text-[28px] leading-[1.15] text-white sm:text-[44px] lg:text-[56px]">{a.title}</h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/90 sm:mt-5 sm:text-[17px]">{a.excerpt}</p>
          <p className="mt-4 text-[13px] uppercase tracking-[0.16em] text-white/70">{a.date}</p>
        </div>
      </header>

      <Breadcrumb items={[{ label: "Blogs", href: "/blog" }, { label: a.title }]} />

      {/* ============================== ARTICLE =============================== */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-16 sm:pt-10">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px]">
          <article className="min-w-0 break-words">
            {a.fullHtml ? (
              <div
                className="blog-api-content text-[16px] leading-relaxed text-stone-600 [&_h1]:mt-8 [&_h1]:font-display [&_h1]:text-[32px] [&_h1]:leading-tight [&_h1]:text-ink [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[28px] [&_h2]:leading-tight [&_h2]:text-ink sm:[&_h2]:text-[32px] [&_h3]:mt-7 [&_h3]:font-display [&_h3]:text-[22px] [&_h3]:leading-snug [&_h3]:text-ink [&_h4]:mt-5 [&_h4]:font-semibold [&_h4]:text-ink [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_li]:leading-relaxed [&_a]:font-medium [&_a]:text-gold-dark [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-gold [&_strong]:font-semibold [&_strong]:text-ink [&_img]:my-6 [&_img]:rounded-2xl"
                dangerouslySetInnerHTML={{ __html: a.fullHtml }}
              />
            ) : (
              a.sections?.map((s) => (
                <section key={s.heading} className="mb-10">
                  <h2 className="font-display text-[28px] leading-tight sm:text-[32px]">{s.heading}</h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mt-4 text-[16px] leading-relaxed text-stone-600">
                      {p}
                    </p>
                  ))}
                </section>
              ))
            )}

            <div className="mt-12 rounded-2xl border border-gold/40 bg-cream p-6 sm:p-8">
              <h3 className="font-display text-[24px]">See the community for yourself</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-stone-600">
                Browse the residences on sale, the Dubai South master plan, or ask the team for the
                latest prices and payment schedules.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/properties"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gold px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-gold-dark"
                >
                  View properties
                </a>
                <a
                  href="/master-plan"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold px-6 py-2.5 text-[14px] font-semibold text-gold-dark hover:bg-gold-light"
                >
                  View the master plan
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-stone-300 px-6 py-2.5 text-[14px] font-semibold text-ink hover:border-gold"
                >
                  Ask the team
                </a>
              </div>
            </div>
          </article>

          <aside className="hidden min-w-0 space-y-6 lg:sticky lg:top-6 lg:block">
            <ListingSidebarCards onOpenAlerts={openAlertModal} />
          </aside>
        </div>
      </section>

      {/* ========================== MORE ARTICLES ============================ */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-[32px]">More from our blog</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((r) => (
            <a
              key={r.slug}
              href={`/blog/${r.slug}`}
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
      {a.faqs && a.faqs.length > 0 && (
        <>
          <FaqSchema faqs={a.faqs} />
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
                  {[0, 1].map((col) => (
                    <div key={col} className="space-y-4">
                      {a.faqs!
                        .map((f, i) => ({ ...f, i }))
                        .filter((_, i) => i % 2 === col)
                        .map((f) => {
                          const open = openFaq === f.i;
                          return (
                            <button
                              type="button"
                              key={f.q}
                              onClick={() => setOpenFaq(open ? -1 : f.i)}
                              className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-4 text-left shadow transition hover:bg-white sm:p-5"
                            >
                              <span className="pointer-events-none flex items-start justify-between gap-3">
                                <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">{f.q}</span>
                                <span className="shrink-0 text-[20px] leading-none text-gold-dark">{open ? "−" : "+"}</span>
                              </span>
                              {open && <span className="mt-3 block text-[13.5px] normal-case leading-relaxed tracking-normal text-stone-600">{f.a}</span>}
                            </button>
                          );
                        })}
                    </div>
                  ))}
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
        </>
      )}

      {/* ============================ LEAD FORM =============================== */}
      <LeadForm />

      {/* ==================== MOBILE SIDEBAR (ABOVE DISCLAIMER) ================= */}
      <MobileSidebarSection onOpenAlerts={openAlertModal} />

      {/* =============================== FOOTER =============================== */}
      <SiteFooter />

      {/* ======================== LISTING ALERTS MODAL ======================== */}
      <ListingAlertsModal
        dialogRef={alertDialogRef}
        openNonce={openNonce}
        idPrefix="blog-listing-alert"
        keyRequirement="Get New Listing Alerts"
        formName="Get New Listing Alerts Modal (Blog)"
      />
    </main>
  );
}

