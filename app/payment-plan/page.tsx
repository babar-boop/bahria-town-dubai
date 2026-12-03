import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import LeadForm from "../components/LeadForm";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Waada Payment Plan: BT Properties 70/30 Post-Handover Plan",
  description:
    "Waada payment plan by BT Properties: 10% booking, 55% during construction, 5% on handover and 30% post handover over 2 years. Full plan, all collections.",
  path: "/payment-plan",
});

const INSTALLMENT_SCHEDULE = [
  { milestone: "Down Payment (On Booking)", date: "On Booking", percentage: "10%" },
  { milestone: "1st Installment", date: "14-May-2025", percentage: "5%" },
  { milestone: "2nd Installment", date: "11-Sep-2025", percentage: "5%" },
  { milestone: "3rd Installment", date: "09-Jan-2026", percentage: "5%" },
  { milestone: "4th Installment", date: "09-May-2026", percentage: "5%" },
  { milestone: "5th Installment", date: "06-Sep-2026", percentage: "5%" },
  { milestone: "6th Installment", date: "04-Jan-2027", percentage: "5%" },
  { milestone: "7th Installment", date: "04-May-2027", percentage: "5%" },
  { milestone: "8th Installment", date: "01-Sep-2027", percentage: "5%" },
  { milestone: "9th Installment", date: "30-Dec-2027", percentage: "5%" },
  { milestone: "On Handover", date: "Q4 2028", percentage: "15%" },
  { milestone: "Post-Handover (Over 24 Months)", date: "Post-Handover", percentage: "30%" },
];

export default function PaymentPlanPage() {
  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-community-pool.jpg"
            alt="Waada community pool — Bahria Town Dubai"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/45" />
        </div>

        <SiteHeader homePrefix="/" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          <h1 className="max-w-4xl font-display text-[clamp(2rem,1.25rem+2.8vw,3.5rem)] leading-[1.08] text-[#d4b07c] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            Waada Payment
            <span className="mt-1 block text-white">Plan by BT Properties</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/90 sm:mt-5 sm:text-[18px]">
            Flexible construction-linked and post-handover installment plans for apartments,
            townhouses, and villas at Waada, Bahria Town Dubai South.{" "}
            <a
              href="#seo-content"
              className="font-semibold text-gold-light underline decoration-gold-light/70 underline-offset-4 transition hover:text-white"
            >
              See more
            </a>
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-ink shadow hover:bg-gold-light"
          >
            Request Payment Schedule
          </a>
        </div>
      </header>

      {/* ======================== PAYMENT PLAN CHART ========================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="max-w-5xl text-[15.5px] leading-relaxed text-stone-600">
          <a
            href="/"
            className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:text-gold"
          >
            BT Properties Dubai
          </a>{" "}
          Payment Plan provides a flexible, buyer-friendly structure tailored
          for homebuyers and investors. With an accessible booking deposit and structured
          installments throughout the construction phase and after handover, owning a residence in
          Waada Dubai South is designed to be straightforward and transparent.
        </p>

        <h3
          id="payment-plan-table-heading"
          className="mt-10 font-display text-[24px] leading-snug text-gold-dark sm:text-[28px]"
        >
          During Construction &amp; Handover Schedule (70/30 Payment Plan):
        </h3>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="payment-plan-table-heading"
          className="waada-table-wrapper mt-5 rounded-2xl border border-stone-200 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-gold max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:shadow-none"
        >
          <table className="waada-responsive-table w-full border-separate border-spacing-0 text-[15px]">
            <caption className="sr-only">
              Bahria Town Dubai Waada installment and payment plan schedule
            </caption>
            <thead className="sticky top-0 z-10 bg-sand text-[13px] font-semibold uppercase tracking-wider text-gold-dark">
              <tr>
                <th scope="col" className="border-b border-stone-200 px-6 py-4 text-center">
                  Installment Milestone
                </th>
                <th scope="col" className="border-b border-stone-200 px-6 py-4 text-center">
                  Schedule
                </th>
                <th scope="col" className="border-b border-stone-200 px-6 py-4 text-center">
                  Percentage
                </th>
              </tr>
            </thead>
            <tbody className="text-stone-700">
              {INSTALLMENT_SCHEDULE.map((row, idx) => (
                <tr
                  key={row.milestone}
                  className={idx % 2 === 0 ? "bg-cream/90" : "bg-white"}
                >
                  <th
                    scope="row"
                    className="border-b border-stone-200/80 px-6 py-4 text-center font-medium text-ink"
                  >
                    {row.milestone}
                  </th>
                  <td
                    data-label="Schedule"
                    className="border-b border-stone-200/80 px-6 py-4 text-center text-stone-600"
                  >
                    {row.date}
                  </td>
                  <td
                    data-label="Percentage"
                    className="border-b border-stone-200/80 px-6 py-4 text-center font-semibold text-gold-dark"
                  >
                    {row.percentage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[13px] text-stone-500">
          *Payment schedules and milestone dates may vary by project, building release, and unit
          type. A 4% Dubai Land Department (DLD) registration fee applies separately. Confirm your
          exact schedule in writing before booking.
        </p>

        <div className="mt-9 text-center">
          <a
            href="#contact"
            className="inline-block rounded-lg bg-gold px-9 py-3.5 text-[15px] font-semibold text-white shadow transition hover:bg-gold-dark"
          >
            Enquire Now!
          </a>
        </div>
      </section>

      {/* ============================= SEO BLOCKS ============================= */}
      <section id="seo-content" className="scroll-mt-6 mx-auto max-w-7xl border-t border-stone-200 px-4 py-14 sm:px-6">
        <div className="space-y-6 text-[15px] leading-relaxed text-stone-600">
          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Understanding the Bahria Town Dubai Payment Plan
            </h2>
            <p className="mt-2">
              The payment plan for Waada by BT Properties in Dubai South is structured to spread
              your investment comfortably across the construction timeline and beyond handover. By
              combining a 10% booking deposit with scheduled construction installments and a
              post-handover balance, buyers can plan cash flow with greater clarity.
            </p>
            <p className="mt-2">
              Whether you are reserving a studio apartment at Altura, a family home at Cascada, a
              townhouse in Rayhan 1, or a standalone villa in Raima or Raiha, structured off-plan
              payment terms help reduce upfront capital pressure while locking in launch pricing.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Key Benefits of the 70/30 Post-Handover Structure
            </h2>
            <p className="mt-2">
              A post-handover payment plan allows qualifying buyers to pay a substantial portion of
              the purchase price after receiving the keys to their residence. This structure is
              particularly attractive for both end users managing relocation budgets and investors
              aligning installments with future rental timelines.
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6 marker:text-gold">
              <li>Accessible 10% down payment to secure an off-plan unit at launch pricing.</li>
              <li>Predictable construction-linked installments distributed across build milestones.</li>
              <li>30% post-handover payment balance spread across 24 months after completion.</li>
              <li>Escrow-regulated off-plan purchasing framework within Dubai South.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[22px] font-semibold text-gold-dark sm:text-[24px]">
              Additional Fees &amp; Booking Process
            </h2>
            <p className="mt-2">
              Alongside the standard developer installment plan, buyers in Dubai should budget for
              the 4% Dubai Land Department (DLD) registration fee and applicable administrative
              charges. Payment terms can differ slightly across phases and individual tower
              releases.
            </p>
            <p className="mt-2">
              To receive the official, unit-specific payment schedule and latest availability sheet
              for Waada Dubai South, submit an enquiry using the form below and our property
              specialists will share the complete breakdown directly.
            </p>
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

