"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import LeadForm from "./LeadForm";
import FaqSchema from "./FaqSchema";
import { ListingProductSchema, ListingRealEstateSchema } from "./RealEstateSchema";
import {
  ListingAlertsModal,
  ListingSidebarCards,
  MobileSidebarSection,
  useListingAlertsModal,
} from "./ListingAlertsSidebar";
import PropertyHorizontalCard from "./PropertyHorizontalCard";
import AmenityIcon, { AMENITIES } from "./AmenityIcon";
import {
  PROJECT_DETAIL_URL,
  PRICE_CARDS,
  CARD_PROJECT,
} from "../data";

export type ListingDetailIcon =
  | "clock"
  | "type"
  | "beds"
  | "bath"
  | "size"
  | "sqftPrice"
  | "furnishing"
  | "category"
  | "handover"
  | "location";

export interface PropertyListingConfig {
  breadcrumbLabel: string;
  categoryHref?: string;
  categoryLabel?: string;
  relatedType?: "Apartment" | "Townhouse" | "Villa";
  relatedHeading?: string;
  h1: React.ReactNode;
  subtitle: string;
  priceText: string;
  priceNote?: string;
  priceSubline: string;
  heroAlt: string;
  gallery: { img: string; alt: string }[];
  details: {
    icon: ListingDetailIcon;
    label: string;
    sublabel?: string;
    value: string;
  }[];
  descEyebrow: string;
  descHeading: string;
  descAvailabilityLabel?: string;
  descLead?: string;
  descParagraphs: string[];
  descExpandedParagraphs?: string[];
  amenities?: { name: string; icon: string }[];
  amenitiesIntro?: string;
  amenitiesNote?: string;
  nearbyPlaces?: {
    intro: string;
    items: { place: string; time: string }[];
  };
  faqIntro: string;
  faqs: { q: string; a: string }[];
  leadFormSubtitle?: string;
  alertPropertyType: string;
  alertKeyRequirement: string;
  alertFormName: string;
  faqBgImg?: string;
  faqBgAlt?: string;
}

function DetailIcon({ kind }: { kind: ListingDetailIcon }) {
  switch (kind) {
    case "clock":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "type":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path d="M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M4 21h16M16 9h3a1 1 0 011 1v11M8 7h2M8 11h2M8 15h2M12 7h0" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "beds":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2M21 18v2M6 10V6h12v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "bath":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path d="M4 12h16a1 1 0 011 1v3a4 4 0 01-4 4H7a4 4 0 01-4-4v-3a1 1 0 011-1zM6 12V5a2 2 0 012-2h2a2 2 0 012 2v1M5 20l-1 2M19 20l1 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "size":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <rect x="3" y="7" width="18" height="12" rx="1" />
          <path d="M7 7V5M12 7V5M17 7V5M7 19v-2M12 19v-2M17 19v-2" strokeLinecap="round" />
        </svg>
      );
    case "sqftPrice":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M6 12h.01M18 12h.01" strokeLinecap="round" />
        </svg>
      );
    case "furnishing":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path d="M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M4 14a2 2 0 012-2h12a2 2 0 012 2v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM6 19v2M18 19v2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "category":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 10h11M14 3v18M10 10v11" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "location":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "handover":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

/** Shared client template for individual `/properties/[slug]` listing pages. */
export default function PropertyListingClient({ config }: { config: PropertyListingConfig }) {
  const pathname = usePathname() || "/properties";
  const [heroImg, setHeroImg] = useState(config.gallery[0]?.img || "/BT/Altura/original.webp");
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentMonthYear, setCurrentMonthYear] = useState("December 2026");
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const { dialogRef: alertDialogRef, openNonce, openAlertModal } = useListingAlertsModal();

  useEffect(() => {
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "Asia/Dubai",
      }).format(new Date());
      if (formatted) setCurrentMonthYear(formatted);
    } catch {}
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? [] : [idx]));
  };

  const indexedFaqs = config.faqs.map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);

  const relatedType = config.relatedType ?? "Apartment";
  const relatedCards = PRICE_CARDS.map((c, i) => ({
    ...c,
    idx: i,
    project: CARD_PROJECT[i],
  })).filter((c) => c.type === relatedType);
  const defaultRelatedHeading = `${relatedCards.length} ${relatedType.toLowerCase()}${relatedCards.length === 1 ? "" : "s"} for sale in Waada`;

  const hasExpandedDesc = Boolean(
    (config.descExpandedParagraphs && config.descExpandedParagraphs.length > 0) ||
      config.nearbyPlaces,
  );

  return (
    <main className="bg-white text-ink">
      <ListingRealEstateSchema
        config={config}
        pathname={pathname}
        defaultAmenities={AMENITIES}
      />
      <ListingProductSchema config={config} pathname={pathname} />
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
          <a href="/properties" className="inline-flex min-h-[44px] items-center hover:text-gold-dark md:min-h-0 md:py-1">Properties</a>
          <span>&gt;</span>
          <a href={config.categoryHref || "/apartments"} className="inline-flex min-h-[44px] items-center hover:text-gold-dark md:min-h-0 md:py-1">
            {config.categoryLabel || "Apartments"}
          </a>
          <span>&gt;</span>
          <span className="py-1 text-stone-600">{config.breadcrumbLabel}</span>
        </nav>

        <div className="mt-5 grid items-end gap-4 sm:mt-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8">
          <div className="min-w-0">
            <h1 className="font-display text-[28px] leading-tight text-balance text-gold sm:text-[42px] lg:text-[46px]">
              {config.h1}
            </h1>
            <p className="mt-2 text-[15px] text-stone-500 sm:text-[17px]">
              {config.subtitle}
            </p>
          </div>
          <div className="min-w-0 text-left lg:max-w-[380px] lg:shrink-0 lg:text-right xl:max-w-none">
            <p className="font-display text-[28px] font-semibold text-gold-dark sm:text-[40px]">
              {config.priceText}
            </p>
            {config.priceNote && (
              <p className="mt-1 text-[13.5px] font-medium text-stone-600">
                {config.priceNote}
              </p>
            )}
            <p className="text-[13.5px] text-stone-500 sm:text-[14.5px] xl:whitespace-nowrap">
              {config.priceSubline}
            </p>
          </div>
        </div>
      </div>

      {/* ======================= HERO SECTION (GALLERY + SIDEBAR) ======================= */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 sm:pb-16">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0">
            <div>
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={heroImg}
                  alt={config.heroAlt}
                  width={1600}
                  height={1000}
                  className="aspect-[16/10] w-full object-cover transition duration-300"
                  priority
                />
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-4">
                {config.gallery.slice(0, 4).map((g) => (
                  <button
                    type="button"
                    key={g.img}
                    onClick={() => setHeroImg(g.img)}
                    aria-label={`View ${g.alt}`}
                    className={`relative cursor-pointer overflow-hidden rounded-lg transition sm:rounded-xl ${
                      heroImg === g.img ? "ring-2 ring-gold" : "opacity-90 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={g.img}
                      alt={g.alt}
                      width={400}
                      height={260}
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Property Details Section */}
            <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:mt-8 sm:p-8">
              <h2 className="font-display text-[24px] font-semibold text-ink sm:text-[28px]">
                Property details
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-3.5">
                {config.details.map((d, idx) => {
                  const isOddLast =
                    config.details.length % 2 === 1 && idx === config.details.length - 1;
                  return (
                    <div
                      key={d.label}
                      className={`flex items-center gap-3.5 rounded-xl border border-stone-100 bg-stone-50/70 p-3.5 transition hover:border-gold/50 hover:bg-white hover:shadow-sm sm:p-4 ${
                        isOddLast ? "sm:col-span-2" : ""
                      }`}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                        <DetailIcon kind={d.icon} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-[11.5px] font-medium uppercase tracking-wider text-stone-500">
                          {d.label}
                          {d.sublabel && (
                            <span className="ml-1.5 font-normal normal-case tracking-normal text-stone-400">
                              ({d.sublabel})
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block break-words text-[14.5px] font-medium leading-snug text-ink sm:text-[15px]">
                          {d.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Content / Description Section */}
            <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:mt-8 sm:p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-stone-500 sm:text-[13px]">
                {config.descEyebrow}
              </p>
              <h2 className="mt-2 font-display text-[22px] font-semibold leading-snug text-ink sm:text-[30px]">
                {config.descHeading}
              </h2>

              {config.descAvailabilityLabel && (
                <p className="mt-3 flex items-center gap-2 text-[14px] font-medium text-stone-600">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-gold-dark">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {config.descAvailabilityLabel}
                </p>
              )}

              {config.descLead && (
                <p className="mt-4 text-[15px] font-medium text-stone-700">
                  {config.descLead}
                </p>
              )}

              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-stone-600">
                {config.descParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {hasExpandedDesc && (
                  <div
                    id="property-full-description"
                    hidden={!isExpanded}
                    className={isExpanded ? "space-y-4 pt-1" : "hidden"}
                  >
                    {config.descExpandedParagraphs?.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                    {config.nearbyPlaces && (
                      <div className="pt-2">
                        <h3 className="font-display text-[20px] font-semibold text-ink sm:text-[22px]">
                          Nearby Places
                        </h3>
                        <p className="mt-2">
                          {config.nearbyPlaces.intro}
                        </p>
                        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 marker:text-gold-dark">
                          {config.nearbyPlaces.items.map((item) => (
                            <li key={item.place}>
                              <span className="font-medium text-ink">{item.place}</span> — {item.time}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {hasExpandedDesc && (
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls="property-full-description"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-[14px] font-semibold text-ink shadow-sm transition hover:border-gold hover:text-gold-dark sm:w-auto"
                >
                  <span>{isExpanded ? "See less description" : "See full description"}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                  >
                    <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>

            {/* Amenities & Facilities Section */}
            <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:mt-8 sm:p-8">
              <h2 className="font-display text-[24px] font-semibold text-ink sm:text-[30px]">
                Amenities &amp; <span className="text-gold">Facilities</span>
              </h2>
              {config.amenitiesIntro && (
                <p className="mt-2 text-[14.5px] leading-relaxed text-stone-600 sm:mt-3 sm:text-[15px]">
                  {config.amenitiesIntro}
                </p>
              )}

              <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-3.5 xl:grid-cols-3">
                {(config.amenities ?? AMENITIES).map((a) => (
                  <div
                    key={a.name}
                    className="flex items-center gap-3.5 rounded-xl border border-stone-100 bg-stone-50/70 p-3.5 transition hover:border-gold/50 hover:bg-white hover:shadow-sm sm:p-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <AmenityIcon kind={a.icon} />
                    </span>
                    <span className="text-[14px] font-medium leading-snug text-ink">{a.name}</span>
                  </div>
                ))}
              </div>
              {config.amenitiesNote && (
                <p className="mt-5 text-[14px] leading-relaxed text-stone-600 sm:text-[14.5px]">
                  {config.amenitiesNote}
                </p>
              )}
            </div>

            {/* Related Listings Section */}
            <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
                <h2 className="font-display text-[24px] font-semibold text-ink sm:text-[28px]">
                  {config.relatedHeading || defaultRelatedHeading}
                </h2>
                <span className="text-[13px] text-stone-500">
                  All listings verified by BT Properties · {currentMonthYear}
                </span>
              </div>

              <div className="space-y-5 sm:space-y-6">
                {relatedCards.map((c) => (
                  <PropertyHorizontalCard
                    key={c.title}
                    card={c}
                    idx={c.idx}
                    project={c.project}
                    currentMonthYear={currentMonthYear}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Sidebar (Desktop/Laptop only; Mobile renders above Disclaimer) */}
          <aside className="hidden min-w-0 space-y-6 self-start lg:sticky lg:top-8 lg:block">
            <ListingSidebarCards onOpenAlerts={openAlertModal} />
          </aside>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={config.faqs} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-bark px-4 py-10 sm:rounded-3xl sm:px-12 sm:py-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image
              src={config.faqBgImg || "/images/orig-altura-tower-2.jpg"}
              alt={config.faqBgAlt || "Altura at Waada FAQs background"}
              fill
              className="object-cover"
            />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">
                  FAQS
                </span>
                <h2 className="mt-4 font-display text-[30px] leading-tight text-white sm:mt-5 sm:text-[46px]">
                  Frequently asked questions
                </h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  {config.faqIntro}
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/70 px-6 py-2.5 text-[13px] font-medium uppercase tracking-wide text-white hover:bg-white hover:text-bark"
              >
                Inquire Now
              </a>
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
                        <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">
                          {f.q}
                        </span>
                        <span className="shrink-0 text-[20px] leading-none text-gold-dark">
                          {isOpen ? "−" : "+"}
                        </span>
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
                        <span className="text-[13px] font-semibold uppercase tracking-wide text-gold-dark">
                          {f.q}
                        </span>
                        <span className="shrink-0 text-[20px] leading-none text-gold-dark">
                          {isOpen ? "−" : "+"}
                        </span>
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
              Contact our sales expert
            </a>
          </div>
        </div>
      </section>

      {/* ============================ LEAD FORM =============================== */}
      <LeadForm subtitle={config.leadFormSubtitle} />

      {/* ==================== MOBILE SIDEBAR (ABOVE DISCLAIMER) ================= */}
      <MobileSidebarSection onOpenAlerts={openAlertModal} />

      {/* =============================== FOOTER =============================== */}
      <SiteFooter />

      {/* ======================== LISTING ALERTS MODAL ======================== */}
      <ListingAlertsModal
        dialogRef={alertDialogRef}
        openNonce={openNonce}
        idPrefix="listing-alert"
        propertyType={config.alertPropertyType}
        keyRequirement={config.alertKeyRequirement}
        formName={config.alertFormName}
      />
    </main>
  );
}

