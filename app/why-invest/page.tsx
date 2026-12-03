/* Investment page (/investment) from Investment.pdf.
   REAL-DATA decisions (authentic-data rule):
   - Stats strip: PDF's "7.5% AVERAGE NET YIELD" and "20K+ GLOBAL INVESTORS"
     are NOT published — Waada is off-plan with no rental history and no
     source for the investor count. Replaced with real figures: AED 460,000
     entry price and the 70/30 plan. Kept: 0% capital gains tax (UAE has no
     capital gains tax on property) and 10YR Golden Visa (UAE property route).
   - Reason 01's description in the PDF repeats 08's flights text (a Figma
     copy error) — fixed to the actual zero-tax copy. Reason 04's "20–30%
     appreciation in key zones" is dropped and replaced with the real
     off-plan advantage (launch prices, handover from Q4 2028, 30% after
     handover). Reason 02's yield claim is reframed around the verifiable
     demand driver (500,000 planned jobs in Dubai South).
   - The 6 identical DAMAC Island 2 cards (EMAAR, 30/70, Q1 2030, AED
     3,550,000) are replaced with the 8 real Waada residences.
   - Golden Visa: AED 2M threshold (UAE property route); the 4 qualifying
     Waada residences are computed from PRICE_CARDS (GOLDEN_VISA_QUALIFYING
     in data.ts); smaller residences can be combined to reach AED 2M. */
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FaqSchema from "../components/FaqSchema";
import LeadForm from "../components/LeadForm";
import { LOCAL_FLAG_ISO2 } from "../components/flags";
import { CONTACT_PHONE_LOCAL } from "../lib/contact";
import {
  PRICE_CARDS,
  CARD_DETAIL_URL,
  GOLDEN_VISA_QUALIFYING,
  PROJECT_DETAIL_URL,
  getCardPriceLabel,
} from "../data";
import { submitLead } from "../lib/submitLead";

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

const STATS = [
  { big: "0%", label: "Capital gains tax" },
  { big: "10YR", label: "Golden Visa" },
  { big: "70/30", label: "Payment plan" },
];

const REASONS: { n: string; icon: React.ReactNode; title: string; desc: string }[] = [
  {
    n: "01",
    icon: <span className="text-[18px] font-bold">%</span>,
    title: "Zero-Tax Investment",
    desc: "No income tax and no capital gains tax on property in Dubai.",
  },
  {
    n: "02",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M3 11l9-8 9 8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "High Rental Returns",
    desc: "Rental demand driven by Dubai South's 500,000 planned jobs and its airport, logistics and business districts.",
  },
  {
    n: "03",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M3 17l6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 7h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Proven Capital Appreciation",
    desc: "A new launch in a 145 sq km city planned for around one million residents — demand is built into the plan.",
  },
  {
    n: "04",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M3 21h18M5 21V8l7-5 7 5v13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Off-Plan Advantage",
    desc: "Buy at launch prices with handover from Q4 2028 — and pay 30% of the price after you receive the keys.",
  },
  {
    n: "05",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
      </svg>
    ),
    title: "Flexible Investment Plans",
    desc: "The 70/30 plan — 10% on booking, 55% during construction, 5% on handover, 30% post-handover over two years.",
  },
  {
    n: "06",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" strokeLinecap="round" />
      </svg>
    ),
    title: "Global Business & Lifestyle Hub",
    desc: "Invest in a city that attracts professionals, entrepreneurs, tourists and residents from around the world every year.",
  },
  {
    n: "07",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6l8-3z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Safe & Transparent Market",
    desc: "Invest with confidence in a government-regulated real estate sector built to protect buyers and investors.",
  },
  {
    n: "08",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "High Accessibility",
    desc: "The city has direct flights from all the major cities in the world.",
  },
];

const INVESTMENT_FAQS = [
  {
    q: "1. Is Waada Dubai South a good investment?",
    a: "Waada may interest investors looking for off-plan residential property in a developing Dubai location. Its family-oriented townhouses, planned community amenities and Dubai South location are factors worth considering. Investment performance will depend on future market conditions.",
  },
  {
    q: "2. What types of investment properties are available in Waada?",
    a: "Waada offers 3 and 4 bedroom townhouses in Rayhan 1. Buyers can explore first-sale and resale units, depending on current availability and the terms offered by individual sellers.",
  },
  {
    q: "3. What is the payment plan for investing in Waada?",
    a: "Rayhan 1 is listed with a 10/60/30 payment plan: 10% down payment, 60% during construction and 30% after handover. Confirm the latest payment terms and additional costs before booking.",
  },
  {
    q: "4. When will Waada townhouses be ready for investment returns?",
    a: "The planned handover for Rayhan 1 is Q4 2028. Investors intending to generate rental income should account for handover, property preparation and tenant placement before expecting rental returns.",
  },
  {
    q: "5. Does Waada Dubai South offer rental income potential?",
    a: "The 3 and 4 bedroom townhouses may appeal to families looking for larger rental homes. Actual rental income will depend on market demand, property condition, achievable rental rates, occupancy and ownership expenses. No rental yield is guaranteed.",
  },
];

export default function InvestmentPage() {
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [guide, setGuide] = useState({ name: "", phone: "", email: "" });

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? [] : [idx]));
  };

  const indexedFaqs = INVESTMENT_FAQS.map((f, idx) => ({ ...f, idx }));
  const faqCol1 = indexedFaqs.filter((_, idx) => idx % 2 === 0);
  const faqCol2 = indexedFaqs.filter((_, idx) => idx % 2 === 1);
  const [guideSent, setGuideSent] = useState(false);
  const [guideSubmitting, setGuideSubmitting] = useState(false);
  const [guideError, setGuideError] = useState("");
  const [mounted, setMounted] = useState(false);
  const [country, setCountry] = useState("ae");
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const hasDetectedRef = useRef(false);
  const phoneEditedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    if (hasDetectedRef.current) return;
    hasDetectedRef.current = true;

    const applyDetectedCountry = (code: string) => {
      if (!code || phoneEditedRef.current) return;
      setGuide((prev) => ({ ...prev, phone: "" }));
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
  }, []);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-community-pool.jpg"
            alt="Community pool at Waada — Bahria Town Dubai"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14">
          <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="min-w-0 pt-2 sm:pt-4">
              <h1 className="font-display text-[36px] leading-[1.08] text-white sm:text-[56px] lg:text-[76px]">
                Invest in
                <br />
                Dubai Real Estate
              </h1>
              <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-white/90 sm:mt-6 sm:text-[17px]">
                Explore high ROI properties in Dubai with tax-free investment benefits and flexible
                payment plans designed for long-term growth and financial security.{" "}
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
              <a
                href="#contact"
                className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-ink shadow hover:bg-gold-light"
              >
                Get Price List Instantly
              </a>
            </div>

            <div className="min-w-0 rounded-3xl bg-white p-5 shadow-2xl sm:p-8">
              {guideSent ? (
                <div className="py-10 text-center">
                  <p className="break-words font-display text-[28px] leading-tight sm:text-[30px]">Thank you, {guide.name}.</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
                    Your request is in. Our team will send you the investor guide and the latest offers
                    shortly.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-[26px] leading-tight">Register Your Interest</h2>
                  <p className="mt-2 text-[14px] text-stone-500">
                    Get the investor guide and latest offers.
                  </p>
                  <form
                    className="mt-6 space-y-4"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!guide.name.trim() || !guide.email.trim() || guideSubmitting) return;
                      if (!phoneValid) {
                        setPhoneError("Please enter a valid phone number.");
                        document.getElementById("investment-guide-phone")?.focus();
                        return;
                      }
                      setPhoneError("");
                      setGuideError("");
                      setGuideSubmitting(true);
                      const result = await submitLead({
                        name: guide.name,
                        phone: guide.phone,
                        email: guide.email,
                        key_requirement: "Investment Guide",
                        formName: "Investment Guide Form",
                      });
                      setGuideSubmitting(false);
                      if (result.ok) {
                        setGuideSent(true);
                      } else {
                        setGuideError(result.error || "Could not submit your request. Please try again.");
                      }
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Full name"
                      required
                      value={guide.name}
                      onChange={(e) => setGuide({ ...guide, name: e.target.value })}
                      className="min-h-[48px] w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-base outline-none focus:border-gold sm:text-[15px]"
                    />
                    <div>
                      <label htmlFor="investment-guide-phone" className="sr-only">
                        Phone number
                      </label>
                      {mounted ? (
                        <PhoneInput
                          key={country}
                          defaultCountry={country}
                          flags={LOCAL_FLAGS}
                          value={guide.phone}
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
                            setGuide((prev) => ({ ...prev, phone }));
                          }}
                          placeholder={CONTACT_PHONE_LOCAL}
                          className="w-full"
                          inputStyle={{ width: "100%" }}
                          inputProps={{
                            id: "investment-guide-phone",
                            name: "phone",
                            required: true,
                            autoComplete: "tel",
                            inputMode: "tel",
                            enterKeyHint: "next",
                            "aria-invalid": phoneError ? true : undefined,
                            "aria-describedby": phoneError ? "investment-guide-phone-error" : undefined,
                          }}
                          countrySelectorStyleProps={{
                            buttonStyle: { paddingInline: "12px" },
                            dropdownStyleProps: {
                              style: { zIndex: 40, width: "min(280px, calc(100vw - 4.5rem))", borderRadius: "10px" },
                            },
                          }}
                          style={
                            {
                              "--react-international-phone-height": "50px",
                              "--react-international-phone-border-color": "#e7e5e4",
                              "--react-international-phone-border-radius": "12px",
                              "--react-international-phone-background-color": "#fafaf9",
                              "--react-international-phone-text-color": "#1c1917",
                              "--react-international-phone-font-size": "max(1rem, 15px)",
                              "--react-international-phone-dropdown-top": "54px",
                              "--react-international-phone-dropdown-item-background-color": "#ffffff",
                              "--react-international-phone-selected-dropdown-item-background-color": "#f3efe9",
                              "--react-international-phone-selected-dropdown-item-text-color": "#1c1917",
                            } as React.CSSProperties
                          }
                        />
                      ) : (
                        <div className="flex h-[50px] w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
                          <span
                            aria-hidden="true"
                            className="flex shrink-0 items-center gap-1.5 border-r border-stone-200 px-3"
                          >
                            <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
                            <span className="border-x-4 border-t-4 border-x-transparent border-t-stone-500" />
                          </span>
                          <input
                            id="investment-guide-phone"
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            inputMode="tel"
                            placeholder={CONTACT_PHONE_LOCAL}
                            value={guide.phone || "+971 "}
                            onChange={(e) => setGuide((prev) => ({ ...prev, phone: e.target.value }))}
                            className="w-full bg-transparent px-3 text-base outline-none sm:text-[15px]"
                          />
                        </div>
                      )}
                      {phoneError && (
                        <p id="investment-guide-phone-error" className="mt-1.5 text-[12.5px] text-red-600" role="alert">
                          {phoneError}
                        </p>
                      )}
                    </div>
                    <input
                      type="email"
                      placeholder="Email address"
                      required
                      value={guide.email}
                      onChange={(e) => setGuide({ ...guide, email: e.target.value })}
                      className="min-h-[48px] w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-base outline-none focus:border-gold sm:text-[15px]"
                    />
                    {guideError && (
                      <p className="rounded-lg bg-red-50 px-4 py-2.5 text-[13px] text-red-700" role="alert">
                        {guideError}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={guideSubmitting}
                      className="w-full cursor-pointer rounded-xl bg-gold py-4 text-[15px] font-bold text-white hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {guideSubmitting ? "Submitting..." : "Get Investment Guide"}
                    </button>
                  </form>
                  <p className="mt-4 text-center text-[12px] text-stone-400">
                    By submitting you agree to be contacted by our team.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ============================= STATS STRIP ============================ */}
      <section className="border-b border-stone-200">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-y-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`text-center ${i > 0 ? "sm:border-l sm:border-stone-300" : ""}`}
            >
              <p className="font-display text-[36px] leading-none text-gold sm:text-[44px]">{s.big}</p>
              <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.14em] text-stone-600">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================== WHY DUBAI / 8 REASONS =================== */}
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-masterplan.jpg"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-bark/85" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-display text-[30px] leading-tight text-white sm:text-[44px] lg:text-[52px]">
            Why Dubai Is the World&rsquo;s Most
            <br />
            <span className="text-gold-light">Secure Investment Market.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-center text-[15px] leading-relaxed text-white/85 sm:text-[16px]">
            No income tax. No capital gains. Government-regulated escrow on every purchase. A legal
            framework built entirely to protect the investor.
          </p>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((r) => (
              <div key={r.n} className="rounded-2xl bg-white p-5 shadow-lg sm:p-6">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-gold-dark">
                    {r.icon}
                  </span>
                  <span className="font-display text-[20px] text-gold">{r.n}</span>
                </div>
                <h3 className="mt-5 font-display text-[21px] leading-snug">{r.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-stone-500">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= WAADA RESIDENCES =========================== */}
      <section id="properties-for-sale" className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20">
        <h2 className="text-center font-display text-[30px] leading-tight sm:text-[42px] lg:text-[46px]">
          Find Your Perfect <span className="text-gold">Dubai South Villa</span>
        </h2>
        <p className="mt-4 text-center text-[16px] text-stone-600">
          Villas &amp; Apartments across Dubai&rsquo;s most desirable neighborhoods.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRICE_CARDS.map((c) => (
            <article key={c.title} className="group relative overflow-hidden rounded-xl shadow-lg">
              <Image
                src={c.img}
                alt={`${c.title} — Waada, Dubai South`}
                width={1200}
                height={920}
                className="h-[460px] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8a6d4b]/95 via-[#8a6d4b]/25 to-transparent" />
              <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">
                Offplan Project
              </span>
              <span className="absolute right-4 top-4 rounded-md bg-white px-3 py-1.5 text-[12px] font-bold tracking-wide text-ink">
                BT PROPERTIES
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                  Featured Developer
                </p>
                <p className="mt-1 font-display text-[24px] uppercase leading-tight">{c.title}</p>
                <p className="mt-1 text-[13px] text-white/85">&bull; Waada, Dubai South</p>
                <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/40 pt-4 text-[12.5px]">
                  <span className="shrink-0">
                    <span className="block text-white/75">Plan</span>
                    <strong className="mt-0.5 block whitespace-nowrap text-[14px]">70/30</strong>
                  </span>
                  <span className="shrink-0">
                    <span className="block text-white/75">Handover</span>
                    <strong className="mt-0.5 block whitespace-nowrap text-[14px]">{c.handover}</strong>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-white/75">Price</span>
                    <strong className="mt-0.5 block whitespace-nowrap text-[14px]">{getCardPriceLabel(c.title)}</strong>
                  </span>
                </div>
                <a
                  href={CARD_DETAIL_URL[PRICE_CARDS.indexOf(c)]}
                  className="mt-4 block rounded-lg bg-white py-3 text-center text-[14px] font-semibold text-bark transition hover:bg-gold-light"
                >
                  View Project
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="/properties"
            className="inline-block rounded-full border border-gold px-8 py-3 text-[14px] font-semibold text-gold-dark hover:bg-gold-light"
          >
            View all properties &rarr;
          </a>
        </div>
      </section>

      {/* ============================ GOLDEN VISA ============================= */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="min-w-0">
            <h2 className="font-display text-[30px] leading-tight sm:text-[42px] lg:text-[46px]">
              Invest in Dubai.
              <br />
              <span className="text-gold">Unlock Golden Visa Benefits.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-stone-600">
              Invest in qualifying real estate and unlock the opportunity to obtain a UAE Golden Visa,
              offering long-term residency, family sponsorship, and the freedom to live, work, and invest
              in one of the world&rsquo;s most dynamic economies.
            </p>
            <div className="mt-8 rounded-2xl border border-stone-200 bg-cream p-5 sm:p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Waada residences that qualify — AED 2M+
              </h3>
              <ul className="mt-4 space-y-3">
                {GOLDEN_VISA_QUALIFYING.map((g) => (
                  <li key={g.name} className="flex items-center justify-between gap-3 border-b border-stone-200 pb-3 text-[14.5px] last:border-0 last:pb-0">
                    <span>
                      <strong>{g.name}</strong>
                      <span className="text-stone-500"> · {g.project}</span>
                    </span>
                    <strong className="shrink-0">Ask For Price</strong>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-[12.5px] text-stone-400">
              *Eligibility depends on prevailing UAE regulations — confirm with our team before you buy.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-7">
              <p className="font-display text-[44px] leading-none text-gold sm:text-[52px]">01</p>
              <h3 className="mt-4 text-[19px] font-bold leading-snug sm:mt-5">AED 2 Million Investment</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-stone-600">
                Qualify for the UAE Golden Visa through eligible property investments starting from AED 2
                million.*
              </p>
              <ul className="mt-5 space-y-3 text-[14px] leading-relaxed text-stone-600">
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Off-plan and completed properties may qualify</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Single or multiple properties can be combined</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Opportunity to secure long-term UAE residency</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-7">
              <p className="font-display text-[44px] leading-none text-gold sm:text-[52px]">02</p>
              <h3 className="mt-5 text-[19px] font-bold leading-snug">10-Year Renewable Residency</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-stone-600">
                Enjoy long-term residency with the flexibility to renew your Golden Visa upon meeting
                applicable requirements.
              </p>
              <ul className="mt-5 space-y-3 text-[14px] leading-relaxed text-stone-600">
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Long-term stability and peace of mind</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />No need for a local sponsor</li>
                <li className="flex gap-2.5"><span className="mt-2 h-2 w-2 shrink-0 bg-gold" />Renewable subject to prevailing regulations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section id="seo-content" className="scroll-mt-6 mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Investment in Waada Dubai South
            </h2>
            <p className="mt-1.5 font-semibold text-stone-700">
              Property Investment Opportunities in Dubai World Central
            </p>
            <p className="mt-2">
              Investment opportunities in Waada Dubai South offer buyers a chance to enter one of Dubai&apos;s
              developing residential districts. Developed by BT Properties (BT Holdings), Waada is a
              master-planned community in Dubai World Central, designed around green spaces, modern homes and
              everyday convenience. With 3 and 4 bedroom townhouses in Rayhan 1, the project offers an option
              for investors looking at long-term property ownership in an emerging location.
            </p>
            <p className="mt-2">
              There are currently 8 townhouses listed, including both first-sale and resale units, giving
              investors different ways to enter the community. Buyers can choose developer inventory or consider
              resale opportunities based on pricing, payment status and unit position.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              About Waada as an Investment
            </h2>
            <p className="mt-1.5">
              Waada is a residential development within Dubai South, an area attracting attention because of its
              growing infrastructure and proximity to major destinations. Rayhan 1 is the townhouse cluster
              within the community, offering 3 and 4 bedroom homes designed for families who need more living
              space.
            </p>
            <p className="mt-2">
              The project is off-plan and under construction, with delivery planned for Q4 2028. Its planned
              parks, landscaped areas and community facilities support a family-focused lifestyle, which may
              appeal to future end users and tenants looking for a residential environment.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Why Invest in Waada Dubai South?
            </h2>
            <p className="mt-1.5">
              Waada offers several factors that buyers may consider when evaluating a property investment. Its
              location, townhouse layouts and planned community facilities create a residential proposition
              within a developing part of Dubai.
            </p>
            <p className="mt-2">Key investment considerations include:</p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li><strong>Emerging location:</strong> Dubai South is developing around major transport, aviation and commercial infrastructure.</li>
              <li><strong>Family-focused homes:</strong> Three and four bedroom layouts appeal to households looking for additional living space.</li>
              <li><strong>Master-planned community:</strong> Parks, walking paths and shared amenities contribute to the overall residential environment.</li>
              <li><strong>Off-plan opportunity:</strong> Buyers can enter the project before its planned completion in Q4 2028.</li>
              <li><strong>Different purchase options:</strong> First-sale and resale listings provide alternative entry routes.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              3 Bedroom Townhouses as an Investment
            </h2>
            <p className="mt-1.5">
              The 3 bedroom townhouse is the most common layout in Rayhan 1. With a built-up area of about 2,726
              sq ft on a plot of roughly 1,856 to 1,895 sq ft, it offers a practical configuration for families
              seeking additional space, comfortable bedrooms and a private outdoor area.
            </p>
            <p className="mt-2">
              From an investment perspective, three bedroom homes may appeal to families who need more room than
              an apartment can provide. Their layout can also suit tenants looking for a longer-term residential
              home, depending on market demand, rental pricing and the property&apos;s final specifications.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              4 Bedroom Townhouses as an Investment
            </h2>
            <p className="mt-1.5">
              For investors targeting larger family households, the 4 bedroom townhouse offers a built-up area
              of about 2,942 sq ft on a plot of around 2,600 sq ft. The additional bedroom and larger plot
              provide more flexibility for families, guests or working from home.
            </p>
            <p className="mt-2">
              Larger layouts may attract tenants who prioritise space and privacy. However, investors should
              compare the purchase price, expected rental income and ongoing ownership costs before deciding
              whether a four bedroom unit offers better investment value.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Capital Appreciation and Rental Potential
            </h2>
            <p className="mt-1.5">
              Dubai South is a developing district, and its long-term residential appeal is connected to
              infrastructure expansion, employment opportunities and the growth of surrounding destinations.
              These factors may support future housing demand, although property values and rental performance
              are never guaranteed.
            </p>
            <p className="mt-2">Investors considering Waada should evaluate two potential returns:</p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li><strong>Capital appreciation:</strong> The possibility of property value growth over time as the surrounding district develops and residential demand changes.</li>
              <li><strong>Rental income:</strong> The potential to generate income by leasing the townhouse after handover, subject to market rents, occupancy and operating expenses.</li>
            </ul>
            <p className="mt-2">
              Before investing, compare similar townhouse prices, rental listings and completed properties in
              nearby communities. This provides a more realistic basis for estimating future returns.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              First Sale or Resale: Which Is Better for Investors?
            </h2>
            <p className="mt-1.5">Waada offers two ways to purchase a townhouse in Rayhan 1:</p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li><strong>First sale:</strong> Buy directly from the developer&apos;s available inventory, with the original payment schedule and applicable purchase terms.</li>
              <li><strong>Resale:</strong> Purchase from an existing buyer who has already made payments. Depending on the unit, resale opportunities may include preferred positions such as single row, near the pool or close to the park.</li>
            </ul>
            <p className="mt-2">
              For investors, the right option depends on the asking price, amount already paid, remaining
              instalments and expected resale or rental potential. Always review the payment history and
              transfer conditions before committing to a resale purchase.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Flexible Payment Plan for Investors
            </h2>
            <p className="mt-1.5">
              Off-plan townhouses in Rayhan 1 are listed with a structured 10/60/30 payment plan. This means
              buyers pay 10% as a down payment, 60% during construction and the remaining 30% after handover.
            </p>
            <p className="mt-2">
              For investors, a staged payment structure can help manage capital commitments over the
              construction period rather than paying the full property price upfront. However, buyers should
              account for instalment deadlines, additional transaction costs and their available cash flow.
            </p>
            <p className="mt-2">
              Payment terms may vary between releases and individual resale units, so confirm the latest
              schedule with the developer or selling agent before making an investment decision.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Delivery Timeline and Investment Planning
            </h2>
            <p className="mt-1.5">
              Rayhan 1 townhouses are currently off-plan and under construction, with handover planned for Q4
              2028. This gives investors a construction period to plan their finances and consider their
              long-term ownership strategy.
            </p>
            <p className="mt-2">
              Buyers planning to rent out their property should account for the time required after handover to
              complete the unit, arrange furnishing if necessary and prepare it for tenants. Investors
              interested in resale should also consider market conditions and transaction costs before
              selecting an exit strategy.
            </p>
            <p className="mt-2">Always confirm the latest construction progress and expected completion date before booking.</p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Why Invest in Dubai South?
            </h2>
            <p className="mt-1.5">
              Dubai South (Dubai World Central) is a developing district with access to major road networks, Al
              Maktoum International Airport and Expo City Dubai. Its wider development plans are attracting
              attention from homebuyers and investors interested in emerging residential locations.
            </p>
            <p className="mt-2">
              As infrastructure and commercial activity expand, the area may benefit from increased demand for
              housing. For property investors, this creates an opportunity to assess residential developments at
              an earlier stage of the district&apos;s growth.
            </p>
            <p className="mt-2">
              However, future appreciation depends on market conditions, infrastructure delivery, supply and
              demand. Investors should assess the location based on their budget, investment horizon and risk
              tolerance.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Who Should Invest in Waada?
            </h2>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-6">
              <li>Long-term investors looking at off-plan residential property in a developing Dubai district</li>
              <li>Property buyers seeking a family townhouse with potential future rental appeal</li>
              <li>Investors with staged capital who prefer a structured construction-linked payment plan</li>
              <li>Resale buyers looking for specific townhouse positions or different purchase terms</li>
              <li>End users planning to own a family home in Dubai South after completion</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Find the Right Investment in Waada
            </h2>
            <p className="mt-1.5">
              Investment opportunities in Waada Dubai South depend on available units, asking prices, payment
              schedules and market conditions. Compare the 3 and 4 bedroom townhouses, review first-sale and
              resale options, and assess the total cost of ownership before making a decision.
            </p>
            <p className="mt-2">
              Speak with a property specialist to understand the available inventory, payment commitments and
              potential investment considerations for Rayhan 1.
            </p>
          </div>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={INVESTMENT_FAQS} />
      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-bark px-6 py-12 sm:px-12">
          <div className="absolute inset-0 opacity-[0.12]">
            <Image src="/images/about-villa-front.jpg" alt="" fill className="object-cover" />
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider text-bark">FAQS</span>
                <h2 className="mt-5 font-display text-[38px] text-white sm:text-[46px]">Frequently asked questions</h2>
                <p className="mt-3 max-w-xl text-[15px] text-white/85">
                  Find answers to the most common questions about Bahria Town Dubai, including its
                  location, properties, amenities, investment potential, and payment plans.
                </p>
              </div>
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
                      className="block w-full cursor-pointer select-none rounded-xl bg-white/95 p-5 text-left shadow transition hover:bg-white"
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
