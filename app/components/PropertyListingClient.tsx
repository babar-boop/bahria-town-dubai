"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import LeadForm from "./LeadForm";
import FaqSchema from "./FaqSchema";
import { ListingRealEstateSchema } from "./RealEstateSchema";
import AmenityIcon, { AMENITIES } from "./AmenityIcon";
import { LOCAL_FLAG_ISO2 } from "./flags";
import {
  CONTACT_PHONE_LOCAL,
  CONTACT_PHONE_TEL,
  buildWhatsAppUrl,
} from "../lib/contact";
import { submitLead } from "../lib/submitLead";
import {
  PROJECT_DETAIL_URL,
  PRICE_CARDS,
  CARD_DETAIL_URL,
  CARD_PROJECT,
  getCardPriceLabel,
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

function bedsOf(title: string): string {
  if (title.startsWith("Studio")) return "Studio";
  return title.split(" ")[0];
}

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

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
  const alertDialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const [country, setCountry] = useState("ae");
  const [alertForm, setAlertForm] = useState({ name: "", email: "", phone: "" });
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [alertSubmitting, setAlertSubmitting] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const [alertError, setAlertError] = useState("");
  const hasDetectedRef = useRef(false);
  const phoneEditedRef = useRef(false);

  useEffect(() => {
    setMounted(true);

    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "Asia/Dubai",
      }).format(new Date());
      if (formatted) setCurrentMonthYear(formatted);
    } catch {}

    if (!hasDetectedRef.current) {
      hasDetectedRef.current = true;
      const applyDetectedCountry = (code: string) => {
        if (!code || phoneEditedRef.current) return;
        setAlertForm((prev) => ({ ...prev, phone: "" }));
        setCountry((prev) => (prev === code ? prev : code));
      };

      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        let detected = "";
        if (tz.includes("Karachi")) detected = "pk";
        else if (tz.includes("Dubai")) detected = "ae";
        else if (tz.includes("Riyadh")) detected = "sa";
        else if (tz.includes("London")) detected = "gb";
        else if (tz.includes("Kolkata")) detected = "in";
        else if (tz.includes("Dhaka")) detected = "bd";
        else if (tz.includes("New_York") || tz.includes("Chicago") || tz.includes("Los_Angeles")) detected = "us";
        else if (tz.includes("Toronto") || tz.includes("Vancouver")) detected = "ca";
        if (detected && detected !== "ae") applyDetectedCountry(detected);
      } catch {}

      fetch("https://api.country.is")
        .then((res) => res.json())
        .then((data) => {
          if (data?.country) {
            const code = String(data.country).toLowerCase();
            if (LOCAL_FLAG_ISO2.includes(code)) applyDetectedCountry(code);
          }
        })
        .catch(() => {
          fetch("https://ipwho.is/")
            .then((res) => res.json())
            .then((data) => {
              if (data?.country_code) {
                const code = String(data.country_code).toLowerCase();
                if (LOCAL_FLAG_ISO2.includes(code)) applyDetectedCountry(code);
              }
            })
            .catch(() => {});
        });
    }

    const dialog = alertDialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openAlertModal = () => {
    setAlertError("");
    setPhoneError("");
    const dialog = alertDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeAlertModal = () => {
    const dialog = alertDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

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
                  <article
                    key={c.title}
                    className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <a
                        href={CARD_DETAIL_URL[c.idx]}
                        className="relative block h-[210px] shrink-0 sm:h-auto sm:w-[320px]"
                      >
                        <Image
                          src={c.img}
                          alt={`${c.title} — ${c.project}, Waada, Dubai South`}
                          fill
                          className="object-cover"
                        />
                      </a>
                      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-display text-[24px] leading-none text-gold-dark sm:text-[26px]">
                              {getCardPriceLabel(c.title)}
                            </p>
                            <p className="mt-2 text-[14px] text-stone-500">
                              {bedsOf(c.title) === "Studio" ? "Studio" : `${bedsOf(c.title)} Beds`} ·{" "}
                              {c.sizeSqft.toLocaleString("en-US")} sq ft
                            </p>
                          </div>
                          <span className="rounded-md bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-bark">
                            BT Properties
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-[20px] leading-snug sm:text-[22px]">
                          {c.title} | {c.project} | Waada, Dubai South
                        </h3>
                        <p className="mt-1 text-[13.5px] text-stone-500">
                          Waada, Dubai South · Handover {c.handover} · Payment plan 70/30
                        </p>
                        <p className="mt-2 text-[12.5px] text-stone-400">
                          Listed by BT Properties — prices from the official Waada price list, {currentMonthYear}.
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-stone-100 pt-4 text-[13px] sm:gap-6">
                          <span>
                            <span className="block text-[11px] uppercase tracking-wide text-stone-400">
                              Handover
                            </span>
                            <strong className="mt-0.5 block text-[14px]">{c.handover}</strong>
                          </span>
                          <span>
                            <span className="block text-[11px] uppercase tracking-wide text-stone-400">
                              Payment plan
                            </span>
                            <strong className="mt-0.5 block text-[14px]">70/30</strong>
                          </span>
                          {c.priceAed >= 2000000 && (
                            <span className="rounded-full bg-gold-light px-3 py-1 text-[11.5px] font-bold uppercase tracking-wide text-gold-dark">
                              Golden Visa eligible
                            </span>
                          )}
                        </div>
                        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-nowrap sm:items-center sm:gap-2">
                          <a
                            href={CONTACT_PHONE_TEL}
                            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-bark-deep hover:shadow-md sm:min-h-[38px]"
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                            </svg>
                            Call
                          </a>
                          <a
                            href="/contact"
                            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-gold/70 bg-white px-4 py-2 text-[13px] font-semibold text-gold-dark shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold/5 hover:shadow-md sm:min-h-[38px]"
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                            </svg>
                            Email
                          </a>
                          <a
                            href={buildWhatsAppUrl({
                              path: CARD_DETAIL_URL[c.idx],
                              itemName: `${c.title} (${c.project})`,
                            })}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#25d366] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1eb856] hover:shadow-md sm:min-h-[38px]"
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                            </svg>
                            WhatsApp
                          </a>
                          <a
                            href={CARD_DETAIL_URL[c.idx]}
                            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-gold-dark hover:shadow-md sm:min-h-[38px]"
                          >
                            View Project
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Sidebar */}
          <aside className="min-w-0 space-y-6 self-start lg:sticky lg:top-8">
            <div className="rounded-2xl bg-bark p-5 text-white shadow-sm sm:p-6">
              <h3 className="font-display text-[22px] leading-snug">
                Be the first to hear about new properties
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/85">
                Waada Phase 2 is coming soon. Leave your details and we&rsquo;ll alert you when new
                residences are released.
              </p>
              <button
                type="button"
                onClick={openAlertModal}
                className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-white px-6 py-2.5 text-[13.5px] font-semibold text-bark transition hover:bg-gold-light sm:w-auto"
              >
                Get new listing alerts
              </button>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                RECOMMENDED SEARCHES
              </h3>
              <ul className="mt-4 space-y-2 text-[14.5px]">
                <li>
                  <a href="/villas" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Villas for sale in Waada
                  </a>
                </li>
                <li>
                  <a href="/apartments" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Apartments for sale in Waada
                  </a>
                </li>
                <li>
                  <a href="/townhouses" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Townhouses for sale in Waada
                  </a>
                </li>
                <li>
                  <a href="/properties" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Properties for sale in Waada
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                INVEST IN OFF PLAN
              </h3>
              <ul className="mt-4 space-y-2 text-[14.5px]">
                <li>
                  <a href="/project/altura" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Altura at Waada
                  </a>
                </li>
                <li>
                  <a href="/project/altura-2" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Altura Phase 2
                  </a>
                </li>
                <li>
                  <a href="/project/cascada" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Cascada 1 at Waada
                  </a>
                </li>
                <li>
                  <a href="/project/cascada-2" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Cascada 2 at Waada
                  </a>
                </li>
                <li>
                  <a href="/project/rayhan" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Rayhan 1 Townhouses
                  </a>
                </li>
                <li>
                  <a href="/project/raima" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Raima Villas
                  </a>
                </li>
                <li>
                  <a href="/project/raiha" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Raiha Villas
                  </a>
                </li>
                <li>
                  <a href="/project/waada-phase-2" className="inline-block py-1 hover:text-gold-dark hover:underline">
                    Waada Phase 2
                  </a>
                </li>
              </ul>
            </div>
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

      {/* =============================== FOOTER =============================== */}
      <SiteFooter />

      {/* ======================== LISTING ALERTS MODAL ======================== */}
      <dialog
        ref={alertDialogRef}
        aria-labelledby="listing-alert-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (alertDialogRef.current) alertDialogRef.current.returnValue = "";
        }}
        className="mobile-cta-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[400px] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-0 text-ink shadow-2xl"
      >
        <div className="relative p-6 sm:p-7">
          <button
            type="button"
            onClick={closeAlertModal}
            aria-label="Close listing alerts form"
            className="absolute right-2.5 top-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {alertSent ? (
            <div className="py-6 text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Subscribed
              </p>
              <h1 id="listing-alert-dialog-title" className="mt-2 font-display text-[28px] leading-tight text-ink">
                You&rsquo;re on the List
              </h1>
              <p className="mt-3 text-[14.5px] leading-relaxed text-stone-600">
                Thank you, {alertForm.name || "friend"}. We&rsquo;ll alert you as soon as new Waada residences
                and Phase 2 releases open.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAlertSent(false);
                  setAlertForm({ name: "", email: "", phone: "" });
                  setPhoneValid(false);
                  phoneEditedRef.current = false;
                  closeAlertModal();
                }}
                className="mt-6 w-full cursor-pointer rounded-lg bg-gold py-3 text-[14px] font-bold uppercase tracking-wider text-white hover:bg-gold-dark"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="pr-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Waada · BT Properties
                </p>
                <h1 id="listing-alert-dialog-title" className="mt-1 font-display text-[26px] leading-tight text-ink">
                  Get New Listing Alerts
                </h1>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-stone-500">
                  Leave your details and we&rsquo;ll notify you when new residences are released.
                </p>
              </div>

              <form
                className="mt-5 space-y-3.5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!alertForm.name.trim() || !alertForm.email.trim() || alertSubmitting) return;
                  if (!phoneValid) {
                    setPhoneError("Please enter a valid phone number.");
                    document.getElementById("listing-alert-phone")?.focus();
                    return;
                  }
                  setPhoneError("");
                  setAlertError("");
                  setAlertSubmitting(true);
                  const result = await submitLead({
                    name: alertForm.name,
                    phone: alertForm.phone,
                    email: alertForm.email,
                    property_type: config.alertPropertyType,
                    key_requirement: config.alertKeyRequirement,
                    formName: config.alertFormName,
                  });
                  setAlertSubmitting(false);
                  if (result.ok) {
                    setAlertSent(true);
                  } else {
                    setAlertError(result.error || "Could not submit your request. Please try again.");
                  }
                }}
              >
                <div>
                  <label htmlFor="listing-alert-name" className="mb-1 block text-[13px] font-medium text-stone-700">
                    Full Name
                  </label>
                  <input
                    id="listing-alert-name"
                    name="name"
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Your full name"
                    value={alertForm.name}
                    onChange={(e) => setAlertForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-base text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white sm:text-[15px]"
                  />
                </div>

                <div>
                  <label htmlFor="listing-alert-email" className="mb-1 block text-[13px] font-medium text-stone-700">
                    Email
                  </label>
                  <input
                    id="listing-alert-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="Your email address"
                    value={alertForm.email}
                    onChange={(e) => setAlertForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-base text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white sm:text-[15px]"
                  />
                </div>

                <div>
                  <label htmlFor="listing-alert-phone" className="mb-1 block text-[13px] font-medium text-stone-700">
                    Phone Number
                  </label>
                  {mounted ? (
                    <PhoneInput
                      key={country}
                      defaultCountry={country}
                      flags={LOCAL_FLAGS}
                      value={alertForm.phone}
                      onChange={(phone, meta) => {
                        const digits = phone.replace(/\D/g, "");
                        const dialDigits = meta.country.dialCode || "";
                        const localDigits = digits.startsWith(dialDigits)
                          ? digits.slice(dialDigits.length)
                          : digits;
                        if (localDigits.length > 0 || meta.country.iso2 !== country) {
                          phoneEditedRef.current = true;
                        }
                        const isEntered = localDigits.length >= 4;
                        setPhoneValid(isEntered);
                        if (isEntered && phoneError) setPhoneError("");
                        setAlertForm((prev) => ({ ...prev, phone }));
                      }}
                      placeholder={CONTACT_PHONE_LOCAL}
                      className="w-full"
                      inputStyle={{ width: "100%" }}
                      inputProps={{
                        id: "listing-alert-phone",
                        name: "phone",
                        required: true,
                        autoComplete: "tel",
                        inputMode: "tel",
                        enterKeyHint: "done",
                        "aria-invalid": phoneError ? true : undefined,
                        "aria-describedby": phoneError ? "listing-alert-phone-error" : undefined,
                      }}
                      countrySelectorStyleProps={{
                        buttonStyle: { paddingInline: "10px" },
                        dropdownStyleProps: {
                          style: {
                            zIndex: 50,
                            top: "auto",
                            bottom: "52px",
                            maxHeight: "185px",
                            width: "min(280px, calc(100vw - 4.5rem))",
                            borderRadius: "10px",
                          },
                        },
                      }}
                      style={
                        {
                          "--react-international-phone-height": "48px",
                          "--react-international-phone-border-color": "#e7e5e4",
                          "--react-international-phone-border-radius": "8px",
                          "--react-international-phone-background-color": "#fafaf9",
                          "--react-international-phone-text-color": "#1c1917",
                          "--react-international-phone-font-size": "max(1rem, 15px)",
                          "--react-international-phone-dropdown-top": "52px",
                          "--react-international-phone-selected-dropdown-item-background-color": "#f3efe9",
                          "--react-international-phone-selected-dropdown-item-text-color": "#1c1917",
                        } as React.CSSProperties
                      }
                    />
                  ) : (
                    <div className="flex min-h-[48px] w-full overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
                      <span
                        aria-hidden="true"
                        className="flex shrink-0 items-center gap-1.5 border-r border-stone-200 px-2.5"
                      >
                        <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
                        <span className="border-x-4 border-t-4 border-x-transparent border-t-stone-500" />
                      </span>
                      <input
                        id="listing-alert-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder={CONTACT_PHONE_LOCAL}
                        value={alertForm.phone || "+971 "}
                        onChange={(e) => setAlertForm((prev) => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-transparent px-3 text-[15px] text-ink placeholder:text-stone-400 outline-none"
                      />
                    </div>
                  )}
                  {phoneError && (
                    <p id="listing-alert-phone-error" className="mt-1.5 text-[12.5px] text-red-600" role="alert">
                      {phoneError}
                    </p>
                  )}
                </div>

                {alertError && (
                  <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700" role="alert">
                    {alertError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={alertSubmitting}
                  className="mt-1 min-h-[48px] w-full cursor-pointer rounded-lg bg-gold py-3.5 text-[14.5px] font-semibold text-white shadow transition hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {alertSubmitting ? "Submitting..." : "Get Listing Alerts"}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </main>
  );
}

