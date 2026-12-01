"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import LeadForm from "../../components/LeadForm";
import FaqSchema from "../../components/FaqSchema";
import AmenityIcon, { AMENITIES } from "../../components/AmenityIcon";
import { LOCAL_FLAG_ISO2 } from "../../components/flags";
import {
  CONTACT_PHONE_LOCAL,
  CONTACT_PHONE_TEL,
  buildWhatsAppUrl,
} from "../../lib/contact";
import { submitLead } from "../../lib/submitLead";
import {
  PROJECT_DETAIL_URL,
  PRICE_CARDS,
  CARD_DETAIL_URL,
  CARD_PROJECT,
  getCardPriceLabel,
} from "../../data";

function bedsOf(title: string): string {
  if (title.startsWith("Studio")) return "Studio";
  return title.split(" ")[0];
}

const GALLERY_IMAGES = [
  { img: "/BT/Altura/original (2).webp", alt: "Studio Apartment Living Area — Altura at Waada" },
  { img: "/BT/Altura/original (4).webp", alt: "Modern Kitchen & Dining Space — Altura at Waada" },
  { img: "/BT/Altura/original (5).webp", alt: "Bedroom Suite & Wardrobes — Altura at Waada" },
  { img: "/BT/Altura/original (6).webp", alt: "Luxury Bathroom & Finishes — Altura at Waada" },
  { img: "/BT/Altura/original (7).webp", alt: "Balcony & Scenic Community Views — Altura at Waada" },
  { img: "/BT/Altura/original (8).webp", alt: "Altura Residential Towers Exterior — Altura at Waada" },
];

const SECOND_GALLERY_IMAGES = [
  { img: "/BT/Altura/original.webp", alt: "1BR Apartment Exterior & Pool Deck — Altura at Waada" },
  { img: "/BT/Altura/original (1).webp", alt: "1BR Apartment Tower View — Altura at Waada" },
  { img: "/BT/Altura/original (3).webp", alt: "1BR Apartment Living & Dining — Altura at Waada" },
  { img: "/BT/Altura/original (9).webp", alt: "1BR Apartment Interior Finishes — Altura at Waada" },
  { img: "/BT/Altura/original (10).webp", alt: "1BR Apartment Amenities — Altura at Waada" },
  { img: "/BT/Altura/original (11).webp", alt: "1BR Apartment Master Bedroom — Altura at Waada" },
];

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

const STUDIO_FAQS = [
  {
    q: "1. What is the starting price for this studio apartment in Altura?",
    a: "The studio apartment in Altura at Waada, Dubai South is priced at AED 460,000 for a 421 sq ft unit on a prime floor with scenic views.",
  },
  {
    q: "2. What is the payment plan for off-plan studio apartments?",
    a: "This property features an official 70/30 developer payment plan: 10% down payment on booking, 60% spread across construction milestones, and 30% on handover.",
  },
  {
    q: "3. When is the expected handover date for Altura at Waada?",
    a: "The anticipated completion and key handover date for Altura residential towers is Q1 2029.",
  },
  {
    q: "4. Can foreign nationals and expats purchase this property?",
    a: "Yes, Waada in Dubai South (Dubai World Central) is a designated freehold development where foreign buyers and non-residents enjoy 100% freehold ownership.",
  },
  {
    q: "5. What building amenities and facilities are included?",
    a: "Residents have full access to an infinity pool, state-of-the-art gym, outdoor yoga studio, rooftop panoramic terrace, children's play area, BBQ zones, smart parking, and 24/7 concierge security.",
  },
];

const SECOND_FAQS = [
  {
    q: "1. What is Altura at Waada?",
    a: "Altura at Waada is a 35-storey off-plan apartment tower in Waada, Dubai South, offering Studio to 2-bedroom apartments.",
  },
  {
    q: "2. Where is Altura at Waada located?",
    a: "It is located in Waada by Bahria Town, Dubai South (Dubai World Central), near Al Maktoum International Airport.",
  },
  {
    q: "3. What is the size of the 1-bedroom apartment in Altura?",
    a: "The 1-bedroom apartment is 744-757 sq.ft. with 1 bathroom.",
  },
  {
    q: "4. When is the handover date for Altura at Waada?",
    a: "The handover is in April 2029, in Q2 2029, with expected completion on 12 April 2029.",
  },
  {
    q: "5. What is the payment plan for Altura at Waada?",
    a: "The payment plan is 10% down payment at sales launch, 60% during construction, and 30% on handover, with a 4% government fee separately.",
  },
  {
    q: "6. What is the price of a 1-bedroom apartment in Altura at Waada?",
    a: "Altura prices start from AED 460,000, with a price range of AED 460,000 to AED 1,244,000 for Studio to 2-bedroom apartments. No separate 1-bedroom starting price is listed on PropertyFinder, so confirm the 1-bedroom price in writing.",
  },
  {
    q: "7. Is the 1-bedroom apartment furnished or unfurnished?",
    a: "This 1-bedroom apartment is unfurnished, so buyers can choose their own finishes and furniture.",
  },
  {
    q: "8. What amenities are available in Altura at Waada?",
    a: "Residents have access to an adult infinity pool and Jacuzzi, a children's pool and play zone, a rooftop terrace, a fitness centre, an outdoor gym and yoga studio, landscaped gardens and walking trails, a games court, a residents' lounge and BBQ areas, a children's play zone, concierge and 24/7 security, smart parking, high-speed elevators, and podium-level retail.",
  },
  {
    q: "9. Is Altura at Waada freehold, and who is the developer?",
    a: "Yes, it is a freehold apartment. The developer is listed as BT Holdings on PropertyFinder, also known as BT Properties.",
  },
  {
    q: "10. How far is Altura at Waada from key locations?",
    a: "Al Maktoum International Airport is around 10 minutes away, the Expo 2020 site around 15 minutes, Dubai Marina around 25 minutes, Palm Jumeirah around 30 minutes, and Downtown Dubai around 35 minutes away.",
  },
];

export default function StudioPropertyClient({
  hideListedAndPricePerSqFt = false,
}: {
  hideListedAndPricePerSqFt?: boolean;
}) {
  const activeGallery = hideListedAndPricePerSqFt ? SECOND_GALLERY_IMAGES : GALLERY_IMAGES;
  const [heroImg, setHeroImg] = useState(activeGallery[0].img);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentMonthYear, setCurrentMonthYear] = useState("November 2026");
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
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const activeFaqs = hideListedAndPricePerSqFt ? SECOND_FAQS : STUDIO_FAQS;
  const indexedFaqs = activeFaqs.map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);

  const apartmentCards = PRICE_CARDS.map((c, i) => ({
    ...c,
    idx: i,
    project: CARD_PROJECT[i],
  })).filter((c) => c.type === "Apartment");

  return (
    <main className="bg-white text-ink">
      <SiteHeader
        homePrefix="/"
        light
        onProjectSelect={(key) => {
          if (key) window.location.href = PROJECT_DETAIL_URL[key];
        }}
      />

      {/* ============================ BREADCRUMB + TITLE ============================ */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <nav className="flex items-center gap-2 text-[14px] text-stone-500" aria-label="Breadcrumb">
          <a href="/" className="flex items-center gap-1.5 hover:text-gold-dark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Home
          </a>
          <span>&gt;</span>
          <a href="/properties" className="hover:text-gold-dark">Properties</a>
          <span>&gt;</span>
          <a href="/apartments" className="hover:text-gold-dark">Apartments</a>
          <span>&gt;</span>
          <span className="text-stone-600">{hideListedAndPricePerSqFt ? "1BR Apartment for Sale" : "Studio for Sale"}</span>
        </nav>

        <div className="mt-6 grid items-end gap-4 lg:grid-cols-[1fr_340px] lg:gap-8">
          <div className="min-w-0">
            <h1 className="font-display text-[36px] leading-tight text-gold sm:text-[46px]">
              {hideListedAndPricePerSqFt ? (
                <>
                  HOT OFFER | WAADA – ALTURA
                  <br />
                  1BR Apartment for Sale in Dubai South
                </>
              ) : (
                "Studio Apartment | Altura"
              )}
            </h1>
            <p className="mt-2 text-[17px] text-stone-500">
              {hideListedAndPricePerSqFt
                ? "Waada, Dubai South · Handover Q2 2029 · Flexible payment plans: 70/30 — 2-year post-handover & payment plan 50/50 — 50% on handover"
                : "Waada, Dubai South · Handover Q1 2029 · Payment Plan 70/30"}
            </p>
          </div>
          <div className="text-left lg:text-right">
            <p className="font-display text-[32px] font-semibold text-gold-dark sm:text-[40px]">
              {hideListedAndPricePerSqFt ? "AED 1,050,000" : "AED 460,000"}
            </p>
            <p className="text-[14.5px] text-stone-500">
              {hideListedAndPricePerSqFt
                ? "1 Bedroom · 750 sq.ft. · Off-Plan | Initial Sale"
                : "Studio · 421 sq ft · Off-Plan | Initial Sale"}
            </p>
          </div>
        </div>
      </div>

      {/* ======================= HERO SECTION (GALLERY + SIDEBAR) ======================= */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:pb-16">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          {/* Left Column: Gallery + Property Details (and future sections) */}
          <div className="min-w-0">
            {/* Gallery - Style matching project detail page */}
            <div>
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={heroImg}
                  alt="Studio Apartment for Sale in Altura — Waada, Dubai South"
                  width={1600}
                  height={1000}
                  className="aspect-[16/10] w-full object-cover transition duration-300"
                  priority
                />
              </div>
              <div className="mt-4 grid grid-cols-4 gap-4">
                {activeGallery.slice(0, 4).map((g) => (
                  <button
                    type="button"
                    key={g.img}
                    onClick={() => setHeroImg(g.img)}
                    aria-label={`View ${g.alt}`}
                    className={`relative cursor-pointer overflow-hidden rounded-xl transition ${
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
            <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-[26px] font-semibold text-ink sm:text-[28px]">
                Property details
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-10">
                {/* 1. Listed */}
                {!hideListedAndPricePerSqFt && (
                  <div className="flex items-center justify-between border-b border-stone-100 pb-4 sm:border-b-0 sm:pb-0">
                    <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      Listed
                    </span>
                    <span className="text-[15px] font-medium text-ink">6 days ago</span>
                  </div>
                )}

                {/* 2. Property Type */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-4 sm:border-b-0 sm:pb-0">
                  <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <path d="M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M4 21h16M16 9h3a1 1 0 011 1v11M8 7h2M8 11h2M8 15h2M12 7h0" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Property Type
                  </span>
                  <span className="text-[15px] font-medium text-ink">
                    {hideListedAndPricePerSqFt ? "Apartment" : "Studio Apartment"}
                  </span>
                </div>

                {/* 3. Bedrooms */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-4 sm:border-b-0 sm:pb-0">
                  <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2M21 18v2M6 10V6h12v4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Bedrooms
                  </span>
                  <span className="text-[15px] font-medium text-ink">
                    {hideListedAndPricePerSqFt ? "1" : "Studio"}
                  </span>
                </div>

                {/* 4. Bathrooms */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-4 sm:border-b-0 sm:pb-0">
                  <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <path d="M4 12h16a1 1 0 011 1v3a4 4 0 01-4 4H7a4 4 0 01-4-4v-3a1 1 0 011-1zM6 12V5a2 2 0 012-2h2a2 2 0 012 2v1M5 20l-1 2M19 20l1 2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Bathrooms
                  </span>
                  <span className="text-[15px] font-medium text-ink">1 Bath</span>
                </div>

                {/* 5. Plot / Unit size */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-4 sm:border-b-0 sm:pb-0">
                  <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <rect x="3" y="7" width="18" height="12" rx="1" />
                        <path d="M7 7V5M12 7V5M17 7V5M7 19v-2M12 19v-2M17 19v-2" strokeLinecap="round" />
                      </svg>
                    </span>
                    Size
                  </span>
                  <span className="text-[15px] font-medium text-ink">
                    {hideListedAndPricePerSqFt ? "750 sq.ft." : "421 ft²"}
                  </span>
                </div>

                {/* 6. Price per ft² */}
                {!hideListedAndPricePerSqFt && (
                  <div className="flex items-center justify-between border-b border-stone-100 pb-4 sm:border-b-0 sm:pb-0">
                    <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                          <rect x="2" y="6" width="20" height="12" rx="2" />
                          <circle cx="12" cy="12" r="2.5" />
                          <path d="M6 12h.01M18 12h.01" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span>
                        <span className="block leading-tight">Price per ft²</span>
                        <span className="block text-[11px] text-stone-400">Unit size</span>
                      </span>
                    </span>
                    <span className="text-[15px] font-medium text-ink">AED 1,092/ft²</span>
                  </div>
                )}

                {/* 7. Furnishing */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-4 sm:border-b-0 sm:pb-0">
                  <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <path d="M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M4 14a2 2 0 012-2h12a2 2 0 012 2v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM6 19v2M18 19v2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Furnishing
                  </span>
                  <span className="text-[15px] font-medium text-ink">Unfurnished</span>
                </div>

                {/* 8. Available from */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-3 text-[14.5px] text-stone-500">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {hideListedAndPricePerSqFt ? "Hand Over" : "Available from"}
                  </span>
                  <span className="text-[15px] font-medium text-ink">
                    {hideListedAndPricePerSqFt ? "Q2 2029" : "Q1 2029 (18 Nov 2026)"}
                  </span>
                </div>
              </div>
            </div>

            {/* Content / Description Section */}
            <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              {hideListedAndPricePerSqFt ? (
                <>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-stone-500">
                    Altura at Waada · Dubai South
                  </p>
                  <h2 className="mt-2 font-display text-[26px] font-semibold leading-snug text-ink sm:text-[30px]">
                    HOT OFFER | WAADA – ALTURA | 1BR Apartment for Sale in Dubai South
                  </h2>

                  <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-stone-600">
                    <p>
                      HOT OFFER | WAADA – ALTURA | 1BR Apartment for Sale in Dubai South is a 1 bedroom and 1 bathroom apartment of 744-757 sq.ft. in Altura at Waada, a 35-storey tower in Waada, Dubai South, available from April 2029 in Q2 2029 with only 10% down payment. The community provides concierge service and 24/7 security, along with smart parking, ensuring a secure and comfortable environment for all residents.
                    </p>
                    <p>
                      The interior remains unfurnished, allowing for complete control over the final finishes and furniture placement. The layout is practical, with a comfortable living area and a private bedroom, making it ideal for a single professional, a couple, or a small family looking for a modern home in a master-planned community.
                    </p>
                    {isExpanded && (
                      <div className="space-y-4 pt-1">
                        <p>
                          Outside the apartment, residents have access to an adult infinity pool and Jacuzzi, a children&rsquo;s pool and play zone, a rooftop terrace, a fitness centre, an outdoor gym and yoga studio, landscaped gardens and walking trails, a games court, a residents&rsquo; lounge and BBQ areas, high-speed elevators, and podium-level retail. The wider Waada community also offers an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel, a cultural centre, parks and linear parks, walking and cycling paths, sports courts, and over 150,000 sq.m. of green space.
                        </p>
                        <p>
                          The development is strategically positioned near major transportation links, connecting residents to Al Maktoum International Airport in around 10 minutes and the Expo 2020 site in around 15 minutes, with Dubai Marina around 25 minutes away and Downtown Dubai around 35 minutes away, while essential retail destinations, international schools, healthcare facilities, and business hubs are easily reachable. The payment plan is 10% down payment at sales launch, 60% during construction, and 30% on handover, with a 4% government fee separately, making this property suitable for long-term family living or high-return rental investment with flexible ownership terms.
                        </p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-stone-500">
                    Villa for sale in Kabbali Hills, Al Helio 2
                  </p>
                  <h2 className="mt-2 font-display text-[26px] font-semibold leading-snug text-ink sm:text-[30px]">
                    Direct from the owner – special price, including
                  </h2>

                  <p className="mt-3 flex items-center gap-2 text-[14px] font-medium text-stone-600">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-gold-dark">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Available from 18 Nov 2026
                  </p>

                  <p className="mt-4 text-[15px] font-medium text-stone-700">
                    Direct from the owner &ndash; special price, including registration fees.
                  </p>

                  <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-stone-600">
                    <p>
                      This gated community provides 24/7 security and controlled access points, ensuring a secure environment for all residents. Within this setting, this 3,600 sqft villa offers four bedrooms and six bathrooms across three floors. The layout is practical, with clear sightlines from the main living areas to the private garden, which serves as a central feature of the home.
                    </p>

                    <p>
                      The interior remains unfurnished, allowing for complete control over the final finishes and furniture placement. The ground floor includes a kitchen, a study, and a dedicated maid&rsquo;s room with an attached bathroom. Upstairs, the bedrooms feature built-in wardrobes and a walk-in closet{isExpanded ? "." : ",..."}
                    </p>

                    {isExpanded && (
                      <div className="space-y-4 pt-1">
                        <p>
                          The master bedroom includes a private balcony overlooking the landscaped grounds, while large double-glazed windows throughout ensure natural sunlight and energy efficiency. Each bathroom is fitted with contemporary fixtures and high-end ceramics.
                        </p>
                        <p>
                          Outside, the private garden space accommodates open-air entertainment, family gatherings, or custom landscaping. Covered private parking spaces are provided directly adjacent to the entrance, with direct access to internal community walking paths, children&rsquo;s play areas, and community sports facilities.
                        </p>
                        <p>
                          The development is strategically positioned near major transportation links, connecting residents quickly to essential retail destinations, international schools, healthcare facilities, and business hubs. Whether for long-term family living or high-return rental investment, this property provides exceptional quality and flexible ownership terms.
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-[14px] font-semibold text-ink shadow-sm transition hover:border-gold hover:text-gold-dark"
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
            </div>

            {/* Amenities & Facilities Section */}
            <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-[26px] font-semibold text-ink sm:text-[30px]">
                Amenities &amp; <span className="text-gold">Facilities</span>
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {AMENITIES.map((a) => (
                  <div
                    key={a.name}
                    className="flex items-center gap-3.5 rounded-xl border border-stone-100 bg-stone-50/70 p-4 transition hover:border-gold/50 hover:bg-white hover:shadow-sm"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sand/60 text-gold-dark">
                      <AmenityIcon kind={a.icon} />
                    </span>
                    <span className="text-[14px] font-medium leading-snug text-ink">{a.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Apartments for Sale in Waada Section */}
            <div className="mt-10 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
                <h2 className="font-display text-[24px] font-semibold text-ink sm:text-[28px]">
                  4 apartments for sale in Waada
                </h2>
                <span className="text-[13px] text-stone-500">
                  All listings verified by BT Properties · {currentMonthYear}
                </span>
              </div>

              <div className="space-y-6">
                {apartmentCards.map((c) => (
                  <article
                    key={c.title}
                    className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <a
                        href={CARD_DETAIL_URL[c.idx]}
                        className="relative block h-[220px] shrink-0 sm:h-auto sm:w-[320px]"
                      >
                        <Image
                          src={c.img}
                          alt={`${c.title} — ${c.project}, Waada, Dubai South`}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-md bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">
                          Off-Plan | Initial Sale
                        </span>
                      </a>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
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
                        <h3 className="mt-3 font-display text-[22px] leading-snug">
                          {c.title} | {c.project} | Waada, Dubai South
                        </h3>
                        <p className="mt-1 text-[13.5px] text-stone-500">
                          Waada, Dubai South · Handover {c.handover} · Payment plan 70/30
                        </p>
                        <p className="mt-2 text-[12.5px] text-stone-400">
                          Listed by BT Properties — prices from the official Waada price list, {currentMonthYear}.
                        </p>
                        <div className="mt-4 flex items-center gap-6 border-t border-stone-100 pt-4 text-[13px]">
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
                        <div className="mt-5 flex flex-wrap items-center gap-2 sm:flex-nowrap">
                          <a
                            href={CONTACT_PHONE_TEL}
                            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-bark-deep hover:shadow-md"
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                            </svg>
                            Call
                          </a>
                          <a
                            href="/contact"
                            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/70 bg-white px-4 py-2 text-[13px] font-semibold text-gold-dark shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold/5 hover:shadow-md"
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
                            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#25d366] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1eb856] hover:shadow-md"
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                            </svg>
                            WhatsApp
                          </a>
                          <a
                            href={CARD_DETAIL_URL[c.idx]}
                            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-gold-dark hover:shadow-md"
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

          {/* Right Column: Sticky Sidebar - Follows down the page alongside all sections */}
          <aside className="space-y-6 self-start lg:sticky lg:top-8">
            <div className="rounded-2xl bg-bark p-6 text-white shadow-sm">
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
                className="mt-5 inline-block cursor-pointer rounded-full bg-white px-6 py-2.5 text-[13.5px] font-semibold text-bark transition hover:bg-gold-light"
              >
                Get new listing alerts
              </button>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                RECOMMENDED SEARCHES
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px]">
                <li>
                  <a href="/villas" className="hover:text-gold-dark hover:underline">
                    Villas for sale in Waada
                  </a>
                </li>
                <li>
                  <a href="/apartments" className="hover:text-gold-dark hover:underline">
                    Apartments for sale in Waada
                  </a>
                </li>
                <li>
                  <a href="/townhouses" className="hover:text-gold-dark hover:underline">
                    Townhouses for sale in Waada
                  </a>
                </li>
                <li>
                  <a href="/properties" className="hover:text-gold-dark hover:underline">
                    Properties for sale in Waada
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                INVEST IN OFF PLAN
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px]">
                <li>
                  <a href="/project/altura" className="hover:text-gold-dark hover:underline">
                    Altura at Waada
                  </a>
                </li>
                <li>
                  <a href="/project/altura-2" className="hover:text-gold-dark hover:underline">
                    Altura Phase 2
                  </a>
                </li>
                <li>
                  <a href="/project/cascada" className="hover:text-gold-dark hover:underline">
                    Cascada 1 at Waada
                  </a>
                </li>
                <li>
                  <a href="/project/cascada-2" className="hover:text-gold-dark hover:underline">
                    Cascada 2 at Waada
                  </a>
                </li>
                <li>
                  <a href="/project/rayhan" className="hover:text-gold-dark hover:underline">
                    Rayhan 1 Townhouses
                  </a>
                </li>
                <li>
                  <a href="/project/raima" className="hover:text-gold-dark hover:underline">
                    Raima Villas
                  </a>
                </li>
                <li>
                  <a href="/project/raiha" className="hover:text-gold-dark hover:underline">
                    Raiha Villas
                  </a>
                </li>
                <li>
                  <a href="/project/waada-phase-2" className="hover:text-gold-dark hover:underline">
                    Waada Phase 2
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={activeFaqs} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-bark px-6 py-12 sm:px-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image
              src="/images/orig-altura-tower-2.jpg"
              alt="Altura at Waada FAQs background"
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
                <h2 className="mt-5 font-display text-[38px] text-white sm:text-[46px]">
                  Frequently asked questions
                </h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  Find answers to key questions regarding studio apartment specifications, payment
                  milestones, ownership eligibility, and handover timelines.
                </p>
              </div>
              <a
                href="#contact"
                className="rounded-full border border-white/70 px-6 py-2.5 text-[13px] font-medium uppercase tracking-wide text-white hover:bg-white hover:text-bark"
              >
                Inquire Now
              </a>
            </div>

            <div className="mt-10 grid items-start gap-4 md:grid-cols-2">
              <div className="space-y-4">
                {faqCol1.map((f) => {
                  const isOpen = openFaqs.includes(f.idx);
                  return (
                    <button
                      type="button"
                      key={f.q}
                      onClick={() => toggleFaq(f.idx)}
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white"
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
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white"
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
              className="mt-8 inline-block rounded-full border border-white/70 px-6 py-2.5 text-[14px] text-white hover:bg-white hover:text-bark"
            >
              Contact our sales expert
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
        aria-labelledby="studio-alert-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (alertDialogRef.current) alertDialogRef.current.returnValue = "";
        }}
        className="mobile-cta-dialog m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-2xl border border-stone-200 bg-white p-0 text-ink shadow-2xl"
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
              <h1 id="studio-alert-title" className="mt-2 font-display text-[28px] leading-tight text-ink">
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
                <h1 id="studio-alert-title" className="mt-1 font-display text-[26px] leading-tight text-ink">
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
                    document.getElementById("studio-alert-phone")?.focus();
                    return;
                  }
                  setPhoneError("");
                  setAlertError("");
                  setAlertSubmitting(true);
                  const result = await submitLead({
                    name: alertForm.name,
                    phone: alertForm.phone,
                    email: alertForm.email,
                    property_type: "Apartment",
                    key_requirement: "Studio for Sale Listing Alerts",
                    formName: "Studio for Sale Alerts Modal",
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
                  <label htmlFor="studio-alert-name" className="mb-1 block text-[13px] font-medium text-stone-700">
                    Full Name
                  </label>
                  <input
                    id="studio-alert-name"
                    name="name"
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Your full name"
                    value={alertForm.name}
                    onChange={(e) => setAlertForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-[15px] text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="studio-alert-email" className="mb-1 block text-[13px] font-medium text-stone-700">
                    Email
                  </label>
                  <input
                    id="studio-alert-email"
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
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-[15px] text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="studio-alert-phone" className="mb-1 block text-[13px] font-medium text-stone-700">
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
                        id: "studio-alert-phone",
                        name: "phone",
                        required: true,
                        autoComplete: "tel",
                        inputMode: "tel",
                        enterKeyHint: "done",
                        "aria-invalid": phoneError ? true : undefined,
                        "aria-describedby": phoneError ? "studio-alert-phone-error" : undefined,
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
                        <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
                        <span className="border-x-4 border-t-4 border-x-transparent border-t-stone-500" />
                      </span>
                      <input
                        id="studio-alert-phone"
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
                    <p id="studio-alert-phone-error" className="mt-1.5 text-[12.5px] text-red-600" role="alert">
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

