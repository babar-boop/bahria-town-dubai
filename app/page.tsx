"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { PROJECTS, FAQS, PRICE_CARDS, DISTRICTS, PROJECT_DETAIL_URL } from "./data";
import { LOCAL_FLAG_ISO2 } from "./components/flags";
import { CONTACT_PHONE_LOCAL } from "./lib/contact";
import AmenityIcon, { AMENITIES } from "./components/AmenityIcon";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import FaqSchema from "./components/FaqSchema";
import LeadForm from "./components/LeadForm";
import { buildWhatsAppUrl } from "./lib/contact";
import { submitLead } from "./lib/submitLead";

/* Internal link used inside the SEO text blocks. */
function ProjLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-gold-dark underline-offset-2 transition hover:underline">
      {children}
    </a>
  );
}

/* ---------------------------------- data ---------------------------------- */

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

const EXPLORE = [
  { name: "Apartment", img: "/images/orig-cascada-exterior-1.jpg", href: "/apartments" },
  { name: "Villa", img: "/images/orig-villas-5.jpg", href: "/villas" },
  { name: "Townhouses", img: "/images/orig-waada-park-stream.jpg", href: "/townhouses" },
];

const GALLERY = [
  { img: "/images/orig-waada-community-pool.jpg", alt: "Community pool at Waada", span: "row-span-2" },
  { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom", span: "col-span-2" },
  { img: "/images/orig-cascada-bedroom.jpg", alt: "Bedroom", span: "" },
  { img: "/images/orig-cascada-dining.jpg", alt: "Dining area", span: "row-span-2" },
  { img: "/images/orig-rayhan-th-10.jpg", alt: "Living room", span: "" },
  { img: "/images/orig-cascada-kitchen.jpg", alt: "Dining and kitchen", span: "" },
];

/* FS Real Estate Advisory reels (fsrealestateadvisoryuae), sent by Ahsen
   Kelly 18 Nov 2026. Thumbnails are the reels' own cover frames, saved
   locally as reel-fs-*.jpg; each card links out to Instagram. */
const REELS = [
  { img: "/images/reel-fs-1.jpg", alt: "Reel — AI vs Real Estate Experience", title: "AI vs Real Estate Experience", date: "16 Nov 2026", href: "https://www.instagram.com/reel/DfzWrCbJQiI/?hl=en" },
  { img: "/images/reel-fs-2.jpg", alt: "Reel — Is Your Agent Advising You or Just Selling to You?", title: "Is Your Agent Advising You or Just Selling to You?", date: "13 Nov 2026", href: "https://www.instagram.com/reel/DfrWmIapVbZ/?hl=en" },
  { img: "/images/reel-fs-3.jpg", alt: "Reel — The 20/80 Payment Plan Mistake", title: "The 20/80 Payment Plan Mistake", date: "10 Nov 2026", href: "https://www.instagram.com/reel/DfjTvlOp6eR/?hl=en" },
  { img: "/images/reel-fs-4.jpg", alt: "Reel — Selling at a Loss Isn't Always Bad", title: "Selling at a Loss Isn't Always a Bad Decision", date: "5 Nov 2026", href: "https://www.instagram.com/reel/DfXEf2XJ7Dy/?hl=en" },
  { img: "/images/reel-fs-5.jpg", alt: "Reel — Buy Property Like You Buy Stocks", title: "Buy Property Like You Buy Stocks", date: "6 Oct 2026", href: "https://www.instagram.com/reel/DeJuBnUjfCm/?hl=en" },
  { img: "/images/reel-fs-6.jpg", alt: "Reel — Invest Smart. Grow Your Wealth.", title: "Invest Smart. Grow Your Wealth.", date: "29 Sep 2026", href: "https://www.instagram.com/reel/Dd30T-2iHfx/?hl=en" },
];

/* ---------------------------------- page ---------------------------------- */

export default function Home() {
  const [showMoreWaada, setShowMoreWaada] = useState(false);
  const priceTrackRef = useRef<HTMLDivElement>(null);
  const [priceActive, setPriceActive] = useState(0);
  const reelTrackRef = useRef<HTMLDivElement>(null);
  const promoVideoRef = useRef<HTMLVideoElement>(null);
  const [reelActive, setReelActive] = useState(0);
  const [projectFilter, setProjectFilter] = useState<string | null>(null);
  const [district, setDistrict] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [search, setSearch] = useState({ type: "Villas & Townhouses", status: "All (Ready, Off-plan, resale)", budget: "Any budget", community: "All Communities" });
  const [searchNote, setSearchNote] = useState("");

  /* Enquiry modal (opened from the Price Overview button). */
  const enquiryRef = useRef<HTMLDialogElement>(null);
  const [enquiry, setEnquiry] = useState({ name: "", email: "", phone: "", message: "" });
  const [enquirySending, setEnquirySending] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");
  const [enquiryMounted, setEnquiryMounted] = useState(false);
  const [enquiryCountry, setEnquiryCountry] = useState("ae");
  const [enquiryPhoneValid, setEnquiryPhoneValid] = useState(false);
  const [enquiryPhoneError, setEnquiryPhoneError] = useState("");
  const enquiryPhoneEditedRef = useRef(false);
  useEffect(() => {
    setEnquiryMounted(true);
    const apply = (code: string) => {
      if (!code || enquiryPhoneEditedRef.current) return;
      setEnquiry((prev) => ({ ...prev, phone: "" }));
      setEnquiryCountry((prev) => (prev === code ? prev : code));
    };
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      let detected = "";
      if (tz.includes("Karachi")) detected = "pk";
      else if (tz.includes("Riyadh")) detected = "sa";
      else if (tz.includes("London")) detected = "gb";
      else if (tz.includes("Kolkata")) detected = "in";
      else if (tz.includes("Dhaka")) detected = "bd";
      else if (tz.includes("New_York") || tz.includes("Chicago") || tz.includes("Los_Angeles")) detected = "us";
      else if (tz.includes("Toronto") || tz.includes("Vancouver")) detected = "ca";
      if (detected) apply(detected);
    } catch { }
    fetch("https://api.country.is")
      .then((res) => res.json())
      .then((data) => {
        const code = data?.country ? String(data.country).toLowerCase() : "";
        if (code && LOCAL_FLAG_ISO2.includes(code)) apply(code);
      })
      .catch(() => { });
  }, []);
  const openEnquiry = () => {
    setEnquiryError("");
    const d = enquiryRef.current;
    if (d && !d.open) d.showModal();
  };
  const closeEnquiry = () => {
    const d = enquiryRef.current;
    if (d && d.open) d.close();
  };
  const handleWatchVideo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("watch-video")?.scrollIntoView({ behavior: "smooth", block: "center" });
    const v = promoVideoRef.current;
    if (v) {
      v.currentTime = 0;
      v.muted = false;
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
    }
  };
  const submitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enquirySending) return;
    if (!enquiryPhoneValid) {
      setEnquiryPhoneError("Please enter a valid phone number.");
      document.getElementById("enquiry-phone")?.focus();
      return;
    }
    setEnquiryPhoneError("");
    setEnquiryError("");
    setEnquirySending(true);
    const result = await submitLead({
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      key_requirement: "Price Overview Enquiry",
      activity_description: enquiry.message,
      formName: "Price Overview Enquiry Modal",
    });
    setEnquirySending(false);
    if (result.ok) setEnquirySent(true);
    else setEnquiryError(result.error || "Could not submit your request. Please try again.");
  };

  /* Price slider: scrolls one card at a time, wraps at both ends. */
  const scrollPrice = (dir: 1 | -1) => {
    const el = priceTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("article");
    const step = (card?.offsetWidth ?? 320) + 24;
    const max = el.scrollWidth - el.clientWidth;
    let next = el.scrollLeft + dir * step;
    if (dir === 1 && el.scrollLeft >= max - 10) next = 0;
    if (dir === -1 && el.scrollLeft <= 10) next = max;
    el.scrollTo({ left: next, behavior: "smooth" });
  };
  const onPriceScroll = () => {
    const el = priceTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("article");
    const step = (card?.offsetWidth ?? 320) + 24;
    setPriceActive(Math.min(visiblePrices.length - 1, Math.round(el.scrollLeft / step)));
  };
  const goToPrice = (i: number) => {
    const el = priceTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("article");
    const step = (card?.offsetWidth ?? 320) + 24;
    el.scrollTo({ left: i * step, behavior: "smooth" });
  };

  /* Reels slider: 4 cards per row on desktop, scrolls one at a time, wraps at both ends. */
  const scrollReels = (dir: 1 | -1) => {
    const el = reelTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("a");
    const step = (card?.offsetWidth ?? 300) + 16;
    const max = el.scrollWidth - el.clientWidth;
    let next = el.scrollLeft + dir * step;
    if (dir === 1 && el.scrollLeft >= max - 10) next = 0;
    if (dir === -1 && el.scrollLeft <= 10) next = max;
    el.scrollTo({ left: next, behavior: "smooth" });
  };
  const onReelsScroll = () => {
    const el = reelTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("a");
    const step = (card?.offsetWidth ?? 300) + 16;
    setReelActive(Math.min(REELS.length - 1, Math.round(el.scrollLeft / step)));
  };
  const goToReel = (i: number) => {
    const el = reelTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("a");
    const step = (card?.offsetWidth ?? 300) + 16;
    el.scrollTo({ left: i * step, behavior: "smooth" });
  };

  /* Projects dropdown → filters the Price Overview slider to that
     project's residences and scrolls to it. */
  const activeProject = PROJECTS.find((p) => p.key === projectFilter) ?? null;
  const visiblePrices = activeProject
    ? PRICE_CARDS.filter((_, i) => activeProject.cards.includes(i))
    : PRICE_CARDS;
  const selectProject = (key: string | null) => {
    setProjectFilter(key);
    setPriceActive(0);
    document.getElementById("price-overview")?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    priceTrackRef.current?.scrollTo({ left: 0 });
    setPriceActive(0);
  }, [projectFilter]);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image src="/images/orig-cascada-exterior-2.jpg" alt="Cascada terraces at sunset — Waada, Bahria Town Dubai" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/45" />
        </div>

        <SiteHeader
          homePrefix=""
          onProjectSelect={(key) => {
            if (key) window.location.href = PROJECT_DETAIL_URL[key];
          }}
        />

        {/* Hero copy */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-36 pt-20 sm:px-6 sm:pt-28">
          <p className="flex items-center gap-3 text-[13px] font-medium tracking-[0.22em] text-white/90">
            <span className="inline-block h-2 w-2 rounded-full bg-white" />
            DUBAI SOUTH &middot; BT PROPERTIES
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-[40px] leading-[1.08] text-white sm:text-[60px]">
            BT Properties Dubai:{" "}
            <span className="mt-1 block">
              Off-Plan Projects in Dubai South
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-base">
            Bahria Town by BT Properties, perfectly located in the heart of Dubai South, offering a
            unique mix of peaceful suburban living and the excitement of city life. As Bahria Town
            development grows into the city&rsquo;s main economic hub, residents can enjoy the best of
            both worlds &ndash; a calm environment for relaxation and work, with the energy of the city
            just a short drive away. Its prime location near Al Maktoum International Airport ensures
            quick travel connections, while easy access to major highways keeps the vibrant city life
            within reach.{" "}
            <a
              href="#lifestyle"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("lifestyle")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-semibold text-gold-light underline decoration-gold-light/70 underline-offset-4 transition hover:text-white"
            >
              See more
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#properties"
              className="flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-[15px] font-medium text-ink shadow-lg hover:bg-gold-light"
            >
              Explore our projects
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <a
              href="#watch-video"
              onClick={handleWatchVideo}
              className="flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-[15px] font-medium text-ink shadow-lg hover:bg-gold-light"
            >
              Watch Video
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* ============================= SEARCH BAR ============================= */}
      <section className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:px-6" aria-label="Search properties">
        <form
          className="rounded-2xl border border-stone-200 bg-white p-4 shadow-[0_18px_45px_rgba(0,0,0,0.12)] sm:p-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSearchNote(`Showing ${search.type} · ${search.status} · ${search.budget} · ${search.community} — scroll down to explore properties.`);
            document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <div className="grid gap-4 md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-end">
            {(
              [
                { label: "Property Type", key: "type", options: ["Villas & Townhouses", "Apartments", "Villas", "Townhouses"] },
                { label: "Status", key: "status", options: ["All (Ready, Off-plan, resale)", "Ready", "Off-plan", "Resale"] },
                { label: "Budget", key: "budget", options: ["Any budget", "Under AED 1M", "AED 1M – 2M", "AED 2M+"] },
                { label: "Community", key: "community", options: ["All Communities", "Altura", "Cascada", "Rayhan", "Raiha"] },
              ] as const
            ).map((f) => (
              <label key={f.key} className="block">
                <span className="mb-1.5 block text-[12px] text-stone-500">{f.label}</span>
                <select
                  value={search[f.key]}
                  onChange={(e) => setSearch({ ...search, [f.key]: e.target.value })}
                  className="w-full appearance-none rounded-lg border border-stone-300 bg-stone-50 px-3 py-3 text-[13px] text-ink outline-none focus:border-gold"
                >
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            ))}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3 text-[14px] font-medium text-white shadow hover:bg-gold-dark"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              Search Properties
            </button>
          </div>
          {searchNote && <p className="mt-3 text-[13px] text-bark">{searchNote}</p>}
        </form>
      </section>

      {/* ============================ WAADA / ABOUT =========================== */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-playfair text-[36px] font-medium leading-[1.1] sm:text-[48px]">
              BT Properties <span className="text-gold">in Dubai</span>
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-stone-600">
              <strong className="font-semibold text-ink">BT Dubai South</strong> is the new master community
              that&rsquo;s quickly becoming the favourite option for buyers looking for great value and a
              family-friendly community. Developed by Bahria at is a self-sufficient community with a vast
              range of lifestyle amenities, educational options, healthcare services, and retail outlets.
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
              The Bahria Town Dubai location features beautifully designed villas in addition to world-class
              amenities, all designed with a community spirit and connection in mind. The project master
              plan will also enjoy a town square along with a huge range of retail, entertainment,
              educational, and health facilities. Properties in Bahria Town Dubai offer a unique
              combination of luxury and modern living in a highly sought-after location. A city within a
              city, Bahria Town Dubai is well on its way to becoming a fully integrated mixed-use master
              community offering a truly world-class quality of life.
              {!showMoreWaada && (
                <button onClick={() => setShowMoreWaada(true)} className="ml-1 font-semibold text-gold-dark underline-offset-2 hover:underline">
                  Show more
                </button>
              )}
            </p>
            {showMoreWaada && (
              <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
                Bahria Town Dubai project in terms of lifestyle amenities will be home to a sports village
                and a community beach. This along with facilities such as a pavilion and an amphitheatre
                further cements BT Properties&rsquo; commitment to making this one of the very best family
                communities in Dubai.
                <button onClick={() => setShowMoreWaada(false)} className="ml-1 font-semibold text-gold-dark underline-offset-2 hover:underline">
                  Show less
                </button>
              </p>
            )}
            <a
              href="#contact"
              className="mt-8 inline-block rounded-lg border border-gold px-7 py-3 text-[14px] font-medium text-gold-dark hover:bg-gold hover:text-white"
            >
              Download Brochure
            </a>
          </div>
          <div className="overflow-hidden rounded-xl shadow-lg">
            <Image src="/images/orig-waada-aerial-masterplan.jpg" alt="Waada masterplan — Altura, Cascada, Rayhan and Raiha districts" width={1600} height={901} className="h-auto w-full object-cover" />
          </div>
        </div>
      </section>

      {/* ========================== EXPLORE PROPERTIES ======================== */}
      <section id="properties" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-[40px] leading-tight sm:text-[48px]">
          Explore <span className="text-gold">Properties</span>
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {EXPLORE.map((p) => (
            <a key={p.name} href={p.href} className="group relative block overflow-hidden rounded-xl shadow-md">
              <Image
                src={p.img}
                alt={p.name}
                width={1200}
                height={800}
                className="h-[300px] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="font-display text-[26px] text-white">{p.name}</p>
                </div>
                <span className="rounded-full border border-white/80 px-4 py-1.5 text-[12px] text-white backdrop-blur-sm group-hover:bg-white group-hover:text-ink">
                  Explore More
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ============================ PRICE OVERVIEW ========================== */}
      <section id="price-overview" className="relative overflow-hidden bg-bark py-20" aria-label="Price overview">
        <div className="absolute inset-0 opacity-[0.12]">
          <Image src="/images/orig-cascada-exterior-3.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-display text-[40px] text-white sm:text-[48px]">Price Overview</h2>
          <p className="mt-3 text-center text-[14px] text-white/80">
            {visiblePrices.length} residences · Waada by BT Properties · Handover Q4 2028 · Starting prices, AED
          </p>
          {activeProject && (
            <div className="mt-5 flex justify-center">
              <span className="flex items-center gap-3 rounded-full bg-white/15 px-4 py-2 text-[13px] text-white backdrop-blur-sm">
                Showing: <strong className="font-semibold">{activeProject.name}</strong>
                <span className="text-white/70">{activeProject.from} · Handover {activeProject.handover}</span>
                <button
                  onClick={() => selectProject(null)}
                  className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-bark hover:bg-gold-light"
                >
                  Show all ✕
                </button>
              </span>
            </div>
          )}
          <div className="relative mt-10">
            <button
              onClick={() => scrollPrice(-1)}
              aria-label="Previous properties"
              className="absolute -left-2 top-[38%] z-10 hidden -translate-y-1/2 rounded-full bg-black/25 p-1 text-white/90 hover:bg-black/40 hover:text-white md:block"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-9 w-9">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div
              ref={priceTrackRef}
              onScroll={onPriceScroll}
              className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-2"
            >
              {visiblePrices.map((c) => (
                <article
                  key={c.title}
                  className="w-[85%] shrink-0 snap-start overflow-hidden rounded-lg border border-white/30 bg-white/5 shadow-lg backdrop-blur-sm sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <Image src={c.img} alt={c.title} width={1200} height={800} className="h-[210px] w-full object-cover" />
                  <div className="p-5 text-center text-white">
                    <p className="font-display text-[16px] uppercase tracking-wide">{c.title}</p>
                    <p className="mt-1 text-[14px] text-white/85">{c.size}</p>
                    <p className="mt-1.5 text-[15px] font-semibold tracking-wide text-gold-light">Ask For Price</p>
                  </div>
                </article>
              ))}
            </div>
            <button
              onClick={() => scrollPrice(1)}
              aria-label="Next properties"
              className="absolute -right-2 top-[38%] z-10 hidden -translate-y-1/2 rounded-full bg-black/25 p-1 text-white/90 hover:bg-black/40 hover:text-white md:block"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-9 w-9">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Price slider pages">
            {visiblePrices.map((c, i) => (
              <button
                key={c.title}
                onClick={() => goToPrice(i)}
                aria-label={`Go to ${c.title}`}
                className={`h-2.5 rounded-full transition-all ${priceActive === i ? "w-7 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"}`}
              />
            ))}
          </div>
          <p className="mt-4 text-center text-[12.5px] text-white/60">
            Starting prices as listed in November 2026 — townhouses from AED 2,691,000, villas from AED 3,900,000.
            Prices and availability change with each launch; confirm the latest with BT Properties.
          </p>
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={openEnquiry}
              className="inline-block cursor-pointer rounded-lg bg-white px-7 py-3.5 text-[13px] font-medium uppercase tracking-wide text-bark shadow hover:bg-gold-light"
            >
              Explore apartments, townhouses, &amp; villas by Waada by BT Properties
            </button>
          </div>
        </div>
      </section>

      {/* ============================ PAYMENT PLAN ============================ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] sm:p-12">
          <div className="text-center">
            <h2 className="font-display text-[36px] leading-tight text-ink sm:text-[44px]">
              Bahria Town Dubai <span className="text-gold">Prices &amp; Payment Plan</span>
            </h2>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-relaxed text-stone-600">
            Bahria Town Dubai by BT Properties at Dubai South offers a flexible and affordable payment plan
            designed to meet the needs of all buyers. With a low booking amount and easy installments spread
            across the construction period, owning your dream home is now within reach. This buyer-friendly
            payment plan ensures maximum convenience, making Bahria Town a top choice for homebuyers and
            investors alike. Don&rsquo;t miss this opportunity to invest in a property that combines
            affordability, flexibility, and value for money.
          </p>
          <div className="mt-6 text-center">
            <a href="#contact" className="inline-block rounded-full border border-gold px-6 py-2.5 text-[13px] font-medium uppercase tracking-wide text-gold-dark hover:bg-gold hover:text-white">
              Get Payment Plan
            </a>
          </div>
          <div className="mt-8 divide-y divide-stone-200">
            {[
              { dot: "bg-gold", title: "On Booking", pct: "10 %", pill: "bg-gold text-white", tag: "On Booking" },
              { dot: "bg-ink", title: "During Construction", pct: "55 %", pill: "bg-ink text-white", tag: "During Construction" },
              { dot: "bg-stone-400", title: "On Handover", pct: "5 %", pill: "bg-stone-400 text-white", tag: "On Handover" },
              { dot: "bg-gold-dark", title: "Post-Handover · 2 Years", pct: "30 %", pill: "bg-gold-dark text-white", tag: "Post-Handover" },
            ].map((r) => (
              <div key={r.title} className="flex items-center justify-between gap-4 py-6">
                <div className="flex items-center gap-4">
                  <span className={`h-4 w-4 shrink-0 rounded-full ${r.dot}`} />
                  <p className="text-[17px] font-semibold">{r.title}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block rounded-lg px-6 py-2 text-[20px] font-bold ${r.pill}`}>{r.pct}</span>
                  <p className="mt-1 text-[12px] text-stone-400">{r.tag}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-stone-500">
            Phase-1 launch plan (70/30) — 10% on booking, 55% during construction, 5% on handover, 30% over 2 years
            after completion. Instalments vary slightly by building and release; the sales team confirms the exact
            schedule. A 4% Dubai Land Department fee is paid separately at registration.
          </p>
        </div>
      </section>

      {/* =========================== WATCH VIDEO ================================ */}
      <section id="watch-video" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-stone-200/80 bg-sand/50 p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_340px]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-dark shadow-sm">
                BT Properties · Dubai South
              </span>
              <h2 className="mt-5 font-display text-[36px] leading-[1.12] sm:text-[44px]">
                Watch Project <span className="text-gold">Overview Video</span>
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-stone-600">
                Get a quick walkthrough of Waada by BT Properties in Dubai South — covering the
                master-planned community, residential options, payment plans, and location advantages
                near Al Maktoum International Airport.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/properties"
                  className="rounded-full border border-stone-300 bg-white px-6 py-3 text-[14px] font-semibold text-ink transition hover:border-gold hover:text-gold-dark"
                >
                  Explore Properties
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl bg-black shadow-xl ring-1 ring-black/10">
              <video
                ref={promoVideoRef}
                src="/BT%20Properties(English).mp4"
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================ AMENITIES =============================== */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-[40px] sm:text-[46px]">
            Amenities &amp; <span className="text-gold">Facilities</span>
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {AMENITIES.map((a) => (
              <div
                key={a.name}
                className="flex items-center gap-4 rounded-xl border border-gold/50 bg-white px-5 py-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <AmenityIcon kind={a.icon} />
                <span className="text-[14px] font-medium leading-snug">{a.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== PROJECT GALLERY =========================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-[40px] sm:text-[46px]">
          Project <span className="text-gold">Gallery</span>
        </h2>
        <div className="mt-8 grid auto-rows-[190px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[210px]">
          {GALLERY.map((g) => (
            <div key={g.img} className={`relative overflow-hidden rounded-xl ${g.span}`}>
              <Image src={g.img} alt={g.alt} fill className="object-cover transition duration-500 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* ========================== INTERACTIVE MAP =========================== */}
      <section className="relative overflow-hidden bg-bark py-20">
        <div className="absolute inset-0 opacity-[0.10]">
          <Image src="/images/orig-waada-masterplan-plan.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[13px] uppercase tracking-[0.25em] text-white/80">Interactive Map</p>
          <h2 className="mt-3 max-w-xl font-display text-[38px] leading-tight text-white sm:text-[46px]">
            Find Your District Within The Masterplan
          </h2>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div className="overflow-hidden rounded-xl border border-white/20 shadow-xl">
              <Image
                src="/images/orig-waada-masterplan-plan.jpg"
                alt={`Waada masterplan — ${DISTRICTS[district].name} district`}
                width={1233}
                height={764}
                className="h-auto w-full object-cover"
              />
              <p className="bg-black/40 px-4 py-2.5 text-[13px] text-white/90">
                Selected district: <strong>{DISTRICTS[district].name}</strong> — {DISTRICTS[district].desc}
              </p>
            </div>
            <div>
              {DISTRICTS.map((d, i) => (
                <a
                  key={d.name}
                  href={d.href}
                  onMouseEnter={() => setDistrict(i)}
                  className={`group flex items-center justify-between border-b border-white/25 py-4 text-left transition ${district === i ? "pl-2" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  <div>
                    <span className="font-display text-[26px] text-white group-hover:text-gold-light transition">{d.name}</span>
                    <span className="mt-1 block text-[12px] uppercase tracking-[0.18em] text-white/75">{d.desc}</span>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 shrink-0 text-white/60 transition group-hover:translate-x-1 group-hover:text-gold-light">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
              <a
                href="#contact"
                className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-[14px] font-medium text-bark shadow hover:bg-gold-light"
              >
                Request Location Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== LOCATION CONNECTIVITY ========================= */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <p className="text-[13px] uppercase tracking-[0.3em] text-ink">Prime Location</p>
        <h2 className="mt-3 font-display text-[40px] text-gold sm:text-[46px]">Location Connectivity</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] text-stone-600">
          Everyday essentials, green spaces and sport are all a short drive from your door.
        </p>
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 text-left md:grid-cols-3">
          {[
            { mins: "07", label: "To Al Maktoum International Airport", active: false },
            { mins: "25", label: "To Dubai Marina Easy Access To International Business Hubs", active: true },
            { mins: "30", label: "To the Mall of The Emirates", active: false },
          ].map((c) => (
            <div
              key={c.mins}
              className={`rounded-2xl border p-7 ${c.active ? "border-gold bg-gold text-white shadow-lg" : "border-stone-200 bg-white shadow-sm"
                }`}
            >
              <p className="font-display text-[44px] leading-none">
                {c.mins} <span className={`text-[16px] ${c.active ? "text-white/85" : "text-stone-400"}`}>mins</span>
              </p>
              <p className={`mt-4 text-[14px] leading-snug ${c.active ? "text-white" : "text-ink"}`}>{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ WHY INVEST ============================== */}
      <section id="why-invest" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[42px] leading-[1.1] sm:text-[50px]">
              Why Invest In
              <span className="block text-gold">Bahria Town Dubai?</span>
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-stone-600">
              BT Dubai South is the new master community that&rsquo;s quickly becoming the favourite option
              for buyers looking for great value and a family-friendly community, developed by Bahria at is
              a self-sufficient community with a vast range of lifestyle amenities, educational options,
              healthcare services, and retail outlets.
            </p>
            <ul className="mt-6 space-y-2 text-[14px] font-medium uppercase tracking-wide text-stone-700">
              {["High Demand", "Extraord Brand", "Long-Term Growth", "High Profit Potential", "Strong Market Presence"].map((b) => (
                <li key={b} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-lg border border-gold px-6 py-3 text-[14px] font-medium text-gold-dark hover:bg-gold hover:text-white"
              >
                1-1 Consultation
              </a>
              <a
                href={buildWhatsAppUrl({ path: "/" })}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#25d366] px-6 py-3 text-[14px] font-medium text-white shadow hover:bg-[#1eb856]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 2a8 8 0 11-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0112 4zm-3.6 4.1c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.7.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-2.1-1c-.3-.1-.5-.2-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a7.6 7.6 0 01-2.2-1.4 8.5 8.5 0 01-1.6-2c-.2-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.5-.4-.5-.6-.5z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-lg">
            <Image src="/images/orig-cascada-exterior-3.jpg" alt="Courtyard pools and towers at Cascada, Waada" width={1600} height={900} className="h-auto w-full object-cover" />
          </div>
        </div>
      </section>

      {/* ============================ SEO TEXT ================================ */}
      <section id="lifestyle" className="scroll-mt-4 bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 text-[15px] leading-relaxed text-stone-700 sm:px-6">
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Villas for sale in Bahria Town</h2>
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
              <li>3-bedroom villa in Bahria Town Dubai</li>
              <li>4-bedroom villa in Bahria Town</li>
              <li>5-bedroom villa in Bahria Town</li>
            </ul>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Plots for sale in Bahria Town</h2>
            <p className="mt-2">
              Bahria Town is a well-known and flourishing real estate development company in Dubai. It
              offers cutting-edge living experiences with luxurious apartments and beautiful villas. BT
              Properties Bahria Town Dubai South project provides world-class amenities along with serene
              parks and medical facilities.
            </p>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Luxury amenities</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Futuristic kitchens and appliances</li>
              <li>Spacious bedrooms and bathrooms</li>
              <li>Private gardens</li>
              <li>Parking spaces</li>
              <li>24/7 security and maintenance services</li>
            </ul>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Properties in Bahria Town Dubai</h2>
            <p className="mt-2">
              Bahria Town offers a wide range of homes designed to meet the needs of modern living. Whether
              you&rsquo;re searching for a stylish apartment, a spacious townhouse, or a luxurious villa,
              this community has something for everyone.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gold-dark">Apartments in Bahria Town Dubai</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Studio: 440–450 sq ft</li>
              <li>1 bedroom: 750–810 sq ft</li>
              <li>2 bedrooms: 1150–1300 sq ft (includes maid&rsquo;s room)</li>
              <li>3 bedrooms: 1700–1950 sq ft (includes maid&rsquo;s room)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gold-dark">Townhouses &amp; villas in Bahria Town Dubai</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>3 bedroom townhouse: 2100–2200 sq ft</li>
              <li>4 bedroom townhouse: 2200–2400 sq ft</li>
              <li>4 bedroom semi-detached villa: 3450–3600 sq ft</li>
              <li>5 bedroom standalone villa: 4700–4800 sq ft (G+2 with elevators)</li>
            </ul>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Waada by BT Properties Projects</h2>
            <p className="mt-2">
              <ProjLink href="/project/waada">Waada by BT Properties</ProjLink> is a self-contained
              residential community in Dubai South (Dubai World Central), designed for comfort, luxury,
              and convenience. It brings together apartments, townhouses, and villas, with thoughtfully
              planned layouts, high-end finishes, and generous green spaces. The community is made up of
              several distinct sub-projects, each with its own architectural style and lifestyle focus.
            </p>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-gold-dark">
                <ProjLink href="/project/altura">Altura</ProjLink>
              </h3>
              <p className="mt-1.5">
                <ProjLink href="/project/altura">Altura</ProjLink> is a modern apartment community within
                Waada that combines high-end design with practical living. It offers studio, 1 bedroom, and
                2 bedroom apartments of approximately 402 sq ft, 740 sq ft, and 1,190 sq ft respectively.
                Handover is expected in Q4 2028. It is a great fit for buyers looking for compact,
                well-planned homes.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gold-dark">
                <ProjLink href="/project/altura-2">Altura Phase 2</ProjLink>
              </h3>
              <p className="mt-1.5">
                <ProjLink href="/project/altura-2">Altura Phase 2</ProjLink> is the next chapter of the{" "}
                <ProjLink href="/project/altura">Altura</ProjLink> community, offering 1 and 2 bedroom
                apartments. Residents can enjoy amenities such as landscaped gardens, an indoor swimming
                pool, and a nearby international school. Handover is expected in Q1 2029. It carries
                forward the design and lifestyle of the first phase.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gold-dark">
                <ProjLink href="/project/cascada">Cascada 1</ProjLink>
              </h3>
              <p className="mt-1.5">
                <ProjLink href="/project/cascada">Cascada 1</ProjLink> is a G+16 residential tower offering
                1, 2, and 3 bedroom apartments. It features a landscaped inner courtyard, and units enjoy
                views of the BT Eiffel Tower. Located just beyond the main gate of Waada, it offers easy
                access and a prime position near the central roundabout. Handover is expected in Q4 2028.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gold-dark">
                <ProjLink href="/project/cascada-2">Cascada 2</ProjLink>
              </h3>
              <p className="mt-1.5">
                <ProjLink href="/project/cascada-2">Cascada 2</ProjLink> is another residential tower within
                Waada, positioned near the main gate with direct roundabout access. It offers residents both
                privacy and accessibility, along with views of the iconic BT Eiffel Tower. Like{" "}
                <ProjLink href="/project/cascada">Cascada 1</ProjLink>, it reflects the nature-inspired,
                green character of the community. Handover is expected in Q4 2028.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gold-dark">
                <ProjLink href="/project/rayhan">Rayhan 1</ProjLink>
              </h3>
              <p className="mt-1.5">
                <ProjLink href="/project/rayhan">Rayhan 1</ProjLink> is a gated community of spacious 3 and
                4 bedroom townhouses designed for families. Each home features generous living areas, a
                modern kitchen, and a private garden or terrace. The community is protected by 24/7 security
                and CCTV. Handover is expected in Q4 2028.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gold-dark">
                <ProjLink href="/project/raiha">Raiha Villas</ProjLink>
              </h3>
              <p className="mt-1.5">
                <ProjLink href="/project/raiha">Raiha</ProjLink> is an upscale villa community of 4 bedroom
                semi-detached villas, each with a private garden. Amenities include landscaped gardens, a
                cycle track, a children&rsquo;s play area, and a shared spa. Located in Dubai South, it is
                close to Expo City Dubai and Al Maktoum International Airport. Delivery is expected in Q4
                2028.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gold-dark">
                <ProjLink href="/project/raima">Raima Villas</ProjLink>
              </h3>
              <p className="mt-1.5">
                <ProjLink href="/project/raima">Raima Villas</ProjLink> is one of the villa communities
                within Waada, offering buyers more space and privacy than apartments or townhouses. Handover
                is expected in 2028. For exact layouts, floor plans, and availability, please request the
                current brochure from our team.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Bahria Town Dubai project location</h2>
            <p className="mt-2">
              The Bahria Town project at Dubai South is strategically located, offering seamless
              connectivity to major highways, business districts, and landmarks. It features modern
              residential communities, commercial spaces, and world-class amenities.
            </p>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Bahria Town Dubai prices</h2>
            <p className="mt-2">
              <ProjLink href="/prices">Bahria Town Dubai prices</ProjLink> of villas and plots in Bahria Town varies depending on location and size,
              offering value for money for investors in Dubai property.
            </p>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Bahria Town Dubai form registration</h2>
            <p className="mt-2">
              The project offers a transparent and streamlined process for international buyers.
            </p>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">Bahria Town Dubai infrastructure</h2>
            <p className="mt-2">It consists of state-of-the-art infrastructure.</p>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">
              How can I get more information about Bahria Town Dubai bookings?
            </h2>
            <p className="mt-2">
              To get more information about bookings, available properties, or projects, visit the
              official website or contact customer service. Real estate agents can also assist.
            </p>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-gold-dark">
              Can foreigners buy property in Bahria Town Dubai?
            </h2>
            <p className="mt-2">
              Yes, people from around the world including Pakistan, India, USA, and the UK can buy
              property in Bahria Town Dubai by BT Properties and complete registration easily.
            </p>
          </div>
          <p className="pt-1 text-stone-600">
            Sizes are indicative and vary by unit and district. For exact layouts, floor plans and
            availability for Altura, Cascada, Rayhan and Raiha, request the price list below and our
            team will share the current brochure.
          </p>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={FAQS} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-bark px-6 py-12 sm:px-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image src="/images/orig-cascada-exterior-2.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">FAQS</span>
                <h2 className="mt-5 font-display text-[38px] text-white sm:text-[46px]">Frequently asked questions</h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  Find answers to the most common questions about Bahria Town Dubai, including its location,
                  properties, amenities, investment potential, and payment plans.
                </p>
              </div>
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
              Contact our Expert
            </a>
          </div>
        </div>
      </section>

      {/* ============================ REELS & SHORTS ========================== */}
      <section id="reels" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-[40px] sm:text-[46px]">
          Reels &amp; <span className="text-gold">Shorts</span>
        </h2>
        <div className="relative mt-8">
          <button
            onClick={() => scrollReels(-1)}
            aria-label="Previous reels"
            className="absolute -left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/30 p-1 text-white/90 shadow hover:bg-black/50 hover:text-white md:block"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-9 w-9">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div
            ref={reelTrackRef}
            onScroll={onReelsScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-2"
          >
            {REELS.map((r) => (
              <a
                key={r.img}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${r.title} — watch on Instagram`}
                className="group relative block w-[46%] shrink-0 snap-start overflow-hidden rounded-xl shadow-md sm:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)]"
              >
                <Image src={r.img} alt={r.alt} width={720} height={1280} className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/25">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow transition group-hover:opacity-100">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-3.5 pt-10 text-white">
                  <span className="block text-[14px] font-semibold leading-snug">{r.title}</span>
                  <span className="mt-0.5 block text-[11.5px] text-white/75">FS Real Estate Advisory · {r.date}</span>
                </span>
              </a>
            ))}
          </div>
          <button
            onClick={() => scrollReels(1)}
            aria-label="Next reels"
            className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/30 p-1 text-white/90 shadow hover:bg-black/50 hover:text-white md:block"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-9 w-9">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Reels slider pages">
          {REELS.map((r, i) => (
            <button
              key={r.img}
              onClick={() => goToReel(i)}
              aria-label={`Go to ${r.title}`}
              className={`h-2.5 rounded-full transition-all ${reelActive === i ? "w-7 bg-bark" : "w-2.5 bg-stone-300 hover:bg-stone-400"}`}
            />
          ))}
        </div>
      </section>

      <LeadForm />

      <SiteFooter />

      {/* ====================== PRICE OVERVIEW ENQUIRY MODAL ====================== */}
      <dialog
        ref={enquiryRef}
        aria-labelledby="enquiry-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[calc(100%-2rem)] max-w-[420px] rounded-2xl border border-stone-200 bg-white p-0 text-ink shadow-2xl backdrop:bg-black/50"
      >
        <div className="relative p-6 sm:p-7">
          <button
            type="button"
            onClick={closeEnquiry}
            aria-label="Close enquiry form"
            className="absolute right-2.5 top-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {enquirySent ? (
            <div className="py-6 text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">Thank you</p>
              <h2 id="enquiry-title" className="mt-2 font-display text-[26px] leading-tight text-ink">
                Enquiry Received
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-stone-600">
                Thank you, {enquiry.name || "friend"}. Our team will contact you shortly with prices and availability.
              </p>
              <button
                type="button"
                onClick={() => {
                  setEnquirySent(false);
                  setEnquiry({ name: "", email: "", phone: "", message: "" });
                  setEnquiryPhoneValid(false);
                  enquiryPhoneEditedRef.current = false;
                  closeEnquiry();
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
                <h2 id="enquiry-title" className="mt-1 font-display text-[26px] leading-tight text-ink">
                  Ask For Price
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-stone-500">
                  Leave your details and we&rsquo;ll get back to you with the latest prices.
                </p>
              </div>
              <form className="mt-5 space-y-3.5" onSubmit={submitEnquiry}>
                <div>
                  <label htmlFor="enquiry-name" className="mb-1 block text-[13px] font-medium text-stone-700">Full Name</label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={enquiry.name}
                    onChange={(e) => setEnquiry((p) => ({ ...p, name: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-[15px] text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-email" className="mb-1 block text-[13px] font-medium text-stone-700">Email</label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Your email address"
                    value={enquiry.email}
                    onChange={(e) => setEnquiry((p) => ({ ...p, email: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-[15px] text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-phone" className="mb-1 block text-[13px] font-medium text-stone-700">Phone Number</label>
                  {enquiryMounted ? (
                    <PhoneInput
                      key={enquiryCountry}
                      defaultCountry={enquiryCountry}
                      flags={LOCAL_FLAGS}
                      value={enquiry.phone}
                      onChange={(phone, meta) => {
                        const digits = phone.replace(/\D/g, "");
                        const dialDigits = meta.country.dialCode || "";
                        const localDigits = digits.startsWith(dialDigits)
                          ? digits.slice(dialDigits.length)
                          : digits;
                        if (localDigits.length > 0 || meta.country.iso2 !== enquiryCountry) {
                          enquiryPhoneEditedRef.current = true;
                        }
                        const isEntered = localDigits.length >= 4;
                        setEnquiryPhoneValid(isEntered);
                        if (isEntered && enquiryPhoneError) setEnquiryPhoneError("");
                        setEnquiry((p) => ({ ...p, phone }));
                      }}
                      placeholder={CONTACT_PHONE_LOCAL}
                      className="w-full"
                      inputStyle={{ width: "100%" }}
                      inputProps={{
                        id: "enquiry-phone",
                        name: "phone",
                        required: true,
                        autoComplete: "tel",
                        inputMode: "tel",
                        enterKeyHint: "done",
                      }}
                      countrySelectorStyleProps={{
                        buttonStyle: { paddingInline: "10px" },
                        dropdownStyleProps: {
                          style: {
                            zIndex: 50,
                            top: "auto",
                            bottom: "52px",
                            maxHeight: "185px",
                            width: "280px",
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
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
                        <span className="border-x-4 border-t-4 border-x-transparent border-t-stone-500" />
                      </span>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder={CONTACT_PHONE_LOCAL}
                        value={enquiry.phone || "+971 "}
                        onChange={(e) => setEnquiry((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full bg-transparent px-3 text-[15px] text-ink placeholder:text-stone-400 outline-none"
                      />
                    </div>
                  )}
                  {enquiryPhoneError && (
                    <p className="mt-1.5 text-[12.5px] text-red-600" role="alert">
                      {enquiryPhoneError}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="enquiry-message" className="mb-1 block text-[13px] font-medium text-stone-700">Message</label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    placeholder="Tell us what you are looking for"
                    value={enquiry.message}
                    onChange={(e) => setEnquiry((p) => ({ ...p, message: e.target.value }))}
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-[15px] text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white"
                  />
                </div>
                {enquiryError && <p className="text-[13px] text-red-600">{enquiryError}</p>}
                <button
                  type="submit"
                  disabled={enquirySending}
                  className="w-full cursor-pointer rounded-lg bg-gold py-3 text-[14px] font-bold uppercase tracking-wider text-white hover:bg-gold-dark disabled:opacity-60"
                >
                  {enquirySending ? "Sending..." : "Submit"}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </main>
  );
}
