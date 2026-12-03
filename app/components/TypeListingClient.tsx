/* Shared listing page for /villas, /apartments and /townhouses.
   STYLE: Property Finder / Bayut-style search listing (from
   Lux_Villa_for_selling.pdf) — filter bar, horizontal listing cards with
   beds/size, handover + payment plan, Call/Email/WhatsApp actions, a
   sidebar, and a "More from Waada" strip. THEME: this project's
   (gold/bark/cream, Inria Serif, BT logo) — NOT the PDF's Lux Villa branding.
   REAL-DATA decisions: the PDF's data is all other-project placeholder
   ("14,913 Ads", The Valley/Oasis/MBR City counts, the same R. Hills 5BR
   villa AED 4,000,000 repeated, One by Binghatti AED 1.7M, R. Hills
   transactions AED 2.6M/1.6M, "283 more transactions", "Est. mortgage AED
   11,896 a month", agent "Faraz Shafi") — NONE of it is published. The
   pages list only the real Waada residences of that type (Villas 2,
   Apartments 4, Townhouses 2), with real beds, sizes, prices, handovers
   and the 70/30 plan. Baths and plot sizes are NOT in the verified data,
   so they are not shown. READY and RE-SALE tabs show an honest empty
   state (everything at Waada is off-plan). The ALL / OFF-PLAN / READY /
   RE-SALE tabs were removed 19 Nov 2026 on Babar's instruction. No
   transaction history exists
   for Waada yet, so the sidebar carries alerts + real internal links
   instead of a transactions table. */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import FaqSchema from "./FaqSchema";
import { CollectionRealEstateSchema } from "./RealEstateSchema";
import LeadForm from "./LeadForm";
import { LOCAL_FLAG_ISO2 } from "./flags";
import {
  CONTACT_PHONE_LOCAL,
  CONTACT_PHONE_TEL,
  buildWhatsAppUrl,
} from "../lib/contact";
import { submitLead } from "../lib/submitLead";
import {
  FAQS,
  PRICE_CARDS,
  CARD_DETAIL_URL,
  CARD_PROJECT,
  PROJECT_DETAIL_URL,
  PROJECT_FROM_PRICE,
  getCardPriceLabel,
} from "../data";

export type TypeConfig = {
  type: "Villa" | "Apartment" | "Townhouse";
  plural: string;
  title: string;
  titleLine2?: string;
  hero: string;
  heroAlt: string;
  intro: string;
  askForPrice?: boolean;
  investLinks?: { label: string; href: string }[];
  seoBlocks: {
    heading: string;
    paragraphs: React.ReactNode[];
    bullets?: string[];
    afterBullets?: string[];
  }[];
  faqs?: { q: string; a: string }[];
};

const PROJECT_HERO: Record<string, string> = {
  Altura: "/images/orig-altura-tower-2.jpg",
  Cascada: "/images/orig-cascada-exterior-3.jpg",
  "Rayhan 1": "/images/orig-waada-park-stream.jpg",
  Raima: "/images/orig-raima-villa-4br.jpg",
  Raiha: "/images/orig-raiha-villa-6br.jpg",
};

const PROJECT_KEY: Record<string, string> = {
  Altura: "altura",
  Cascada: "cascada",
  "Rayhan 1": "rayhan",
  Raima: "raima",
  Raiha: "raiha",
};

function bedsOf(title: string): string {
  if (title.startsWith("Studio")) return "Studio";
  return title.split(" ")[0];
}

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

export default function TypeListingClient({ config }: { config: TypeConfig }) {
  const [query, setQuery] = useState("");
  const [beds, setBeds] = useState("All");
  const [sort, setSort] = useState("popular");
  const [project, setProject] = useState("All");
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [currentMonthYear, setCurrentMonthYear] = useState("November 2026");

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
    } catch { }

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
      } catch { }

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
            .catch(() => { });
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

  const indexedFaqs = (config.faqs || FAQS).map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);

  const cards = useMemo(
    () =>
      PRICE_CARDS.map((c, i) => ({ ...c, idx: i, project: CARD_PROJECT[i] })).filter(
        (c) => c.type === config.type,
      ),
    [config.type],
  );

  const projects = useMemo(() => {
    const m = new Map<string, number>();
    cards.forEach((c) => m.set(c.project, (m.get(c.project) ?? 0) + 1));
    return [...m.entries()];
  }, [cards]);

  const bedOptions = useMemo(() => {
    const s = new Set<string>();
    cards.forEach((c) => s.add(bedsOf(c.title)));
    return ["All", ...[...s]];
  }, [cards]);

  const filtered = useMemo(() => {
    let list = cards.filter((c) => {
      if (project !== "All" && c.project !== project) return false;
      if (beds !== "All" && bedsOf(c.title) !== beds) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (!(c.title + " " + c.project + " Waada Dubai South").toLowerCase().includes(q)) return false;
      }
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.priceAed - b.priceAed);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.priceAed - a.priceAed);
    if (sort === "size-asc") list = [...list].sort((a, b) => a.sizeSqft - b.sizeSqft);
    return list;
  }, [cards, project, beds, query, sort]);

  const categoryPath = `/${config.plural.toLowerCase()}`;

  return (
    <main className="bg-white text-ink">
      <CollectionRealEstateSchema
        title={`${config.title}${config.titleLine2 ? ` ${config.titleLine2}` : ""}`}
        description={config.intro}
        path={categoryPath}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: config.plural, path: categoryPath },
        ]}
        items={cards.map((c) => ({
          name: `${c.title} — ${c.project}, Waada`,
          path: CARD_DETAIL_URL[c.idx],
          propertyType: c.type,
          size: c.size,
          priceText: c.price,
          img: c.img,
        }))}
      />
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image src={config.hero} alt={config.heroAlt} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/50" />
        </div>
        <SiteHeader
          homePrefix="/"
          onProjectSelect={(key) => {
            if (key) window.location.href = PROJECT_DETAIL_URL[key];
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6">
          <h1 className="max-w-4xl font-display text-[clamp(2rem,1.25rem+2.8vw,3.5rem)] leading-[1.08] text-[#d4b07c] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {config.title}
            {config.titleLine2 && (
              <span className="mt-1 block text-white">{config.titleLine2}</span>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-white/90">
            {config.intro}{" "}
            <a
              href="#seo-content"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("seo-content")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-semibold text-gold-light underline decoration-gold-light/70 underline-offset-4 transition hover:text-white"
            >
              See more
            </a>
          </p>
          <p className="mt-4 text-[14px] font-medium uppercase tracking-[0.16em] text-white/75">
            {cards.length} {cards.length === 1 ? "residence" : "residences"} · Waada, Dubai South · by BT
            Properties
          </p>
        </div>
      </header>

      {/* ============================ FILTER BAR ============================== */}
      <section className="border-b border-stone-200 bg-cream/60">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex min-h-[48px] flex-1 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 sm:px-5">
              <span className="shrink-0 text-gold-dark">⌕</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by project — Altura, Cascada, Rayhan 1, Raima, Raiha"
                className="min-w-0 w-full bg-transparent text-base outline-none placeholder:text-stone-400 sm:text-[15px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center px-2 text-[13px] font-semibold text-gold-dark"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <label className="flex min-w-0 items-center gap-2 text-[14px] text-stone-600">
                <span className="shrink-0">Beds</span>
                <select
                  value={beds}
                  onChange={(e) => setBeds(e.target.value)}
                  className="min-h-[44px] min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-base outline-none focus:border-gold sm:px-4 sm:text-[14px]"
                >
                  {bedOptions.map((b) => (
                    <option key={b} value={b}>
                      {b === "All" ? "All beds" : b === "Studio" ? "Studio" : `${b} beds`}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex min-w-0 items-center gap-2 text-[14px] text-stone-600">
                <span className="shrink-0">Sort</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="min-h-[44px] min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-base outline-none focus:border-gold sm:px-4 sm:text-[14px]"
                >
                  <option value="popular">Popular</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="size-asc">Size: small to large</option>
                </select>
              </label>
            </div>
          </div>

          {/* Project chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setProject("All")}
              className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-medium transition ${project === "All"
                ? "border-bark bg-bark text-white"
                : "border-stone-300 bg-white text-stone-600 hover:border-bark"
                }`}
            >
              All projects ({cards.length})
            </button>
            {projects.map(([p, n]) => (
              <button
                type="button"
                key={p}
                onClick={() => setProject(project === p ? "All" : p)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-medium transition ${project === p
                  ? "border-bark bg-bark text-white"
                  : "border-stone-300 bg-white text-stone-600 hover:border-bark"
                  }`}
              >
                {p} ({n})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== LISTINGS + SIDEBAR ============================= */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-stone-500">
              <p>
                {filtered.length} {config.plural.toLowerCase()} for sale in Waada
                {query.trim() && ` matching "${query.trim()}"`}
              </p>
              <p className="hidden text-[13px] sm:block">
                All listings verified by BT Properties · {currentMonthYear}
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 p-8 text-center">
                <p className="font-display text-[24px]">No matches</p>
                <p className="mt-3 text-[15px] text-stone-600">
                  Try a different search or clear the filters.
                </p>
                <button
                  onClick={() => {
                    setQuery("");
                    setBeds("All");
                    setProject("All");
                  }}
                  className="mt-6 rounded-full bg-gold px-7 py-3 text-[14px] font-semibold text-white hover:bg-gold-dark"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {filtered.map((c) => (
                  <article
                    key={c.title}
                    className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <a
                        href={CARD_DETAIL_URL[c.idx]}
                        className="relative block h-[210px] shrink-0 sm:h-auto sm:w-[240px] md:w-[280px] lg:w-[320px]"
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
                            <p className="font-display text-[26px] leading-none text-gold-dark">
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
                        <h2 className="mt-3 font-display text-[22px] leading-snug">
                          {c.title} | {c.project} | Waada, Dubai South
                        </h2>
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
                        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
                          <a
                            href={CONTACT_PHONE_TEL}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-bark-deep hover:shadow-md sm:min-h-[40px] sm:px-5"
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                            </svg>
                            Call
                          </a>
                          <a
                            href="/contact"
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-gold/70 bg-white px-4 py-2 text-[13.5px] font-semibold text-gold-dark shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold/5 hover:shadow-md sm:min-h-[40px] sm:px-5"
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
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#25d366] px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1eb856] hover:shadow-md sm:min-h-[40px] sm:px-5"
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                            </svg>
                            WhatsApp
                          </a>
                          <a
                            href={CARD_DETAIL_URL[c.idx]}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-gold-dark hover:shadow-md sm:min-h-[40px] sm:px-6"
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
            )}

            {/* More from Waada */}
            <div className="mt-14">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-[28px]">More from Waada</h2>
                <a href="/properties" className="text-[14px] font-semibold text-gold-dark hover:underline">
                  View all
                </a>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Object.keys(PROJECT_HERO)
                  .filter((p) => !cards.some((c) => c.project === p))
                  .slice(0, 3)
                  .map((p) => (
                    <a
                      key={p}
                      href={PROJECT_DETAIL_URL[PROJECT_KEY[p]]}
                      className="group overflow-hidden rounded-2xl border border-stone-200 shadow-sm transition hover:border-gold hover:shadow-md"
                    >
                      <div className="relative h-[150px]">
                        <Image src={PROJECT_HERO[p]} alt={`${p} — Waada, Dubai South`} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                        <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-ink">
                          Off-Plan
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="text-[12px] uppercase tracking-wide text-stone-400">
                          {config.askForPrice
                            ? "Ask For Price"
                            : `From AED ${PROJECT_FROM_PRICE[p].toLocaleString("en-US")}`}
                        </p>
                        <p className="mt-1 font-display text-[19px] leading-snug group-hover:text-gold-dark">
                          {p} at Waada
                        </p>
                        <p className="mt-1 text-[13px] text-stone-500">Waada, Dubai South</p>
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-6 lg:sticky lg:top-6">
            <div className="rounded-2xl bg-bark p-5 text-white sm:p-6">
              <h3 className="font-display text-[22px] leading-snug">Be the first to hear about new properties</h3>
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

            <div className="rounded-2xl border border-stone-200 p-5 sm:p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Recommended searches
              </h3>
              <ul className="mt-4 space-y-1.5 text-[14.5px]">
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

            <div className="rounded-2xl border border-stone-200 p-5 sm:p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Invest in Off Plan
              </h3>
              <ul className="mt-4 space-y-1.5 text-[14.5px]">
                {config.investLinks ? (
                  config.investLinks.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="inline-block py-1 hover:text-gold-dark hover:underline">
                        {item.label}
                      </a>
                    </li>
                  ))
                ) : (
                  <>
                    <li>
                      <a href="/why-invest" className="inline-block py-1 hover:text-gold-dark hover:underline">
                        Why invest in Dubai real estate
                      </a>
                    </li>
                    <li>
                      <a href="/why-invest" className="inline-block py-1 hover:text-gold-dark hover:underline">
                        Golden Visa — AED 2M+ residences
                      </a>
                    </li>
                    <li>
                      <a href="/master-plan" className="inline-block py-1 hover:text-gold-dark hover:underline">
                        Dubai South master plan
                      </a>
                    </li>
                    <li>
                      <a href="/blog" className="inline-block py-1 hover:text-gold-dark hover:underline">
                        Market insights &amp; updates
                      </a>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section id="seo-content" className="scroll-mt-6 mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
          {config.seoBlocks.map((b) => (
            <div key={b.heading}>
              <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">{b.heading}</h2>
              {b.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "mt-1.5" : "mt-2"}>
                  {p}
                </p>
              ))}
              {b.bullets && b.bullets.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  {b.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {b.afterBullets?.map((p, i) => (
                <p key={i} className="mt-2">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={config.faqs || FAQS} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20">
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

      {/* ======================== LISTING ALERTS MODAL ======================== */}
      <dialog
        ref={alertDialogRef}
        aria-labelledby="listing-alert-title"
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
              <h1 id="listing-alert-title" className="mt-2 font-display text-[28px] leading-tight text-ink">
                You&rsquo;re on the List
              </h1>
              <p className="mt-3 text-[14.5px] leading-relaxed text-stone-600">
                Thank you, {alertForm.name || "friend"}. We&rsquo;ll alert you as soon as new Waada{" "}
                {config.plural.toLowerCase()} and Phase 2 releases open.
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
                <h1 id="listing-alert-title" className="mt-1 font-display text-[26px] leading-tight text-ink">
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
                    property_type: config.type,
                    key_requirement: "Get New Listing Alerts",
                    formName: "Get New Listing Alerts Modal",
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
                        className="w-full bg-transparent px-3 text-base text-ink placeholder:text-stone-400 outline-none sm:text-[15px]"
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
