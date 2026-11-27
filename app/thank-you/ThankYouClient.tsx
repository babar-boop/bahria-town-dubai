"use client";

import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { PROJECT_DETAIL_URL } from "../data";

const NEXT_STEPS = [
  {
    num: "01",
    text: "Our advisor reviews your requirements.",
  },
  {
    num: "02",
    text: "You receive the price list and brochure on WhatsApp or email.",
  },
  {
    num: "03",
    text: "We arrange a call or viewing at a time that suits you.",
  },
];

export default function ThankYouClient() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <SiteHeader
        light
        hideAppointment
        homePrefix="/"
        onProjectSelect={(key) => {
          if (key) window.location.href = PROJECT_DETAIL_URL[key];
        }}
      />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-stone-200/80 bg-white px-6 py-12 text-center shadow-[0_12px_40px_rgba(0,0,0,0.05)] sm:px-12 sm:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold text-gold-dark">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path
                  d="M20 6L9 17l-5-5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>

          <span className="mt-6 inline-block rounded-full border border-gold/25 bg-cream px-5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Request Received &amp; Confidential
          </span>

          <h1 className="mx-auto mt-6 max-w-2xl font-display text-[34px] leading-[1.15] text-ink sm:text-[46px]">
            Thank You for Your Interest in BT Properties Dubai
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-stone-600">
            We have received your request. One of our property advisors will contact you
            shortly with the latest prices, payment plans and floor plans for Waada in
            Dubai South.
          </p>

          <div className="mt-10 border-t border-gold/45 pt-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-stone-500">
              What happens next?
            </p>

            <div className="mt-6 grid gap-5 text-left md:grid-cols-3">
              {NEXT_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-stone-200/80 bg-cream/60 p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold text-[12px] font-semibold text-white">
                    {step.num}
                  </span>
                  <p className="mt-4 text-[14px] leading-relaxed text-stone-700">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <a
              href="/"
              className="inline-block rounded-full border border-stone-300 bg-white px-8 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-gold hover:text-gold-dark"
            >
              Return Home
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

