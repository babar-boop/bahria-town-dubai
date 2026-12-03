/* Master Plan page (/master-plan) from Master_Plan.pdf.
   Masterplan: the REAL Dubai South district plan — the colour-coded
   district diagram from the PDF (a vector graphic, cropped from a 150-DPI
   render and saved as public/images/dubai-south-masterplan.jpg), NOT a
   generic render. Location: a REAL OpenStreetMap map of Dubai South (tiles
   stitched from tile.openstreetmap.org, zoom 12, centred on the geocoded
   Dubai South point 24.87847, 55.12338, gold pin) + an "Open in Maps" link
   to live Google Maps. A live Google Maps iframe was tried first but could
   not be verified to render (headless Chrome blocks the embed), so the page
   uses the verifiable static map instead. The stray
   "Dubai South Marketing" fragment in the PDF text is dropped. */
"use client";

import { useState } from "react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FaqSchema from "../components/FaqSchema";
import LeadForm from "../components/LeadForm";
import { FAQS, PROJECT_DETAIL_URL } from "../data";

const DISTRICTS: { name: string; color: string; desc: string }[] = [
  {
    name: "Residential District",
    color: "#a8a05a",
    desc: "The Pulse, South Bay, Hayat, South Living, South Square — and Waada by BT Properties.",
  },
  {
    name: "Al Maktoum International Airport",
    color: "#3b8bc2",
    desc: "The central infrastructure anchor of Dubai South.",
  },
  {
    name: "Commercial District",
    color: "#8a6f52",
    desc: "Commercial district in the north-west of the plan.",
  },
  {
    name: "Business Park",
    color: "#9aa0a3",
    desc: "Business district beside the Logistics District.",
  },
  {
    name: "Logistics District",
    color: "#8f9599",
    desc: "Logistics uses within the airport economic corridor.",
  },
  {
    name: "Aviation District",
    color: "#7b5a8a",
    desc: "Aviation uses within the airport economic corridor.",
  },
  {
    name: "Golf District",
    color: "#4a6b57",
    desc: "Golf district in the west of the plan.",
  },
  {
    name: "Expo 2020",
    color: "#d97b4f",
    desc: "Expo City Dubai, north-east of the Residential District.",
  },
];

const DRIVE_TIMES: { place: string; time: string }[] = [
  { place: "Al Maktoum International Airport", time: "10 min" },
  { place: "Expo City Dubai", time: "15 min" },
  { place: "Dubai Marina", time: "25–30 min" },
  { place: "Downtown Dubai", time: "35–40 min" },
];

export default function MasterPlanPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-aerial-masterplan.jpg"
            alt="Aerial view of the Waada master community — Bahria Town Dubai"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-28 sm:pt-20">
          <h1 className="max-w-4xl font-display text-[clamp(2rem,1.25rem+2.8vw,3.5rem)] leading-[1.08] text-[#d4b07c] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            Waada Master Plan
            <span className="mt-1 block text-white">by BT Properties</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-white/90 sm:mt-6 sm:text-[17px]">
            A vibrant new community where life thrives amid modern infrastructure and lush green spaces.
            Invest in Bahria Town Dubai.
          </p>
        </div>
      </header>

      {/* ============================ MASTER PLAN ============================= */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16">
        <p className="text-[15px] font-medium text-ink">Master Plan</p>
        <h2 className="mt-2 font-display text-[28px] leading-tight sm:text-[38px] lg:text-[46px]">
          Dubai South <span className="text-gold">Master Plan</span>
        </h2>
        <div className="mt-6 max-w-5xl space-y-4 text-[15.5px] leading-relaxed text-stone-600">
          <p>
            The Dubai South master plan spans approximately 145 sq km and is structured as an integrated
            city rather than a conventional residential community. Al Maktoum International Airport forms
            the central infrastructure anchor, surrounded by dedicated residential, aviation, logistics,
            commercial, business and golf districts.
          </p>
          <p>
            Residential development is concentrated across several distinct neighbourhoods, including The
            Pulse, South Bay, Hayat, South Living and South Square, with further large-scale communities
            planned as the population grows. These areas are supported by schools, parks, retail,
            community facilities and employment districts within the wider city.
          </p>
          <p>
            A defining feature of the master plan is the close relationship between housing and
            employment. The Residential District sits alongside one of Dubai&rsquo;s largest aviation and
            logistics hubs, with Al Maktoum International Airport, the Logistics District, MBR Aerospace
            Hub and connections towards Jebel Ali forming a major economic corridor around the community.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {[
            { big: "145 sq km", small: "Master plan area" },
            { big: "~1 million", small: "Planned residents" },
            { big: "500,000", small: "Job opportunities" },
            { big: "30 km", small: "From Jebel Ali Port" },
          ].map((s) => (
            <div key={s.small} className="min-w-0 rounded-2xl border border-stone-200 bg-cream px-4 py-5 text-center sm:px-5 sm:py-6">
              <p className="font-display text-[22px] leading-none text-gold-dark sm:text-[28px]">{s.big}</p>
              <p className="mt-2 text-[13px] text-stone-500">{s.small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================= THE PLAN DIAGRAM =========================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-stone-200 shadow-lg">
          <Image
            src="/images/dubai-south-masterplan.jpg"
            alt="Dubai South master plan — Residential, Commercial, Business Park, Logistics, Aviation, Golf, Expo 2020 and Al Maktoum International Airport districts"
            width={2000}
            height={1469}
            className="h-auto w-full"
          />
          <div className="border-t border-stone-200 bg-cream px-6 py-5">
            <p className="text-[14.5px] leading-relaxed text-stone-600">
              <strong className="text-ink">Dubai South master plan.</strong> Waada by BT Properties is in
              the Residential District — the eastern edge of the plan, beside Expo City Dubai. E311 Sheikh
              Mohammed bin Zayed Road runs along the north of the city; E611 Emirates Road along the south.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DISTRICTS.map((d) => (
            <div key={d.name} className="rounded-2xl border border-stone-200 p-5">
              <span className="flex items-center gap-2.5">
                <span className="h-4 w-4 shrink-0 rounded-sm" style={{ background: d.color }} />
                <span className="text-[14.5px] font-bold leading-snug">{d.name}</span>
              </span>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-stone-500">{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================== LOCATION ============================== */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-2">
          <div className="min-w-0 overflow-hidden rounded-2xl border border-stone-200 shadow-lg">
            <Image
              src="/images/dubai-south-map.jpg"
              alt="Map of Dubai South — Al Maktoum International Airport, E311 and E611, with Waada's location marked"
              width={768}
              height={560}
              className="h-auto w-full"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-white px-4 py-4 sm:px-5">
              <p className="min-w-0 text-[13.5px] text-stone-500">
                <strong className="text-ink">Dubai South</strong> · Madinat Al Mataar, Dubai, UAE ·{" "}
                <span className="text-[12px]">Map © OpenStreetMap contributors</span>
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dubai+South%2C+Dubai%2C+UAE"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gold px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-gold-dark"
              >
                Open in Maps
              </a>
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-[15px] font-medium text-ink">Location</p>
            <h2 className="mt-2 font-display text-[28px] leading-tight sm:text-[38px] lg:text-[46px]">
              Location and <span className="text-gold">Connectivity</span>
            </h2>
            <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-stone-600">
              <p>
                Dubai South occupies a strategic position in southern Dubai, centred around Al Maktoum
                International Airport and close to Expo City Dubai and Jebel Ali. The wider master
                development is connected to Sheikh Mohammed bin Zayed Road, Emirates Road and Expo Road,
                providing access to Dubai&rsquo;s main residential, employment and logistics hubs.
              </p>
              <p>
                The Residential District is also served by a public bus route connecting residents to Expo
                Metro Station, while the long-term transport network is expected to strengthen further as
                Al Maktoum International Airport and surrounding infrastructure continue to expand.
              </p>
            </div>
            <h3 className="mt-8 text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
              Approximate drive times
            </h3>
            <ul className="mt-4 space-y-3">
              {DRIVE_TIMES.map((d) => (
                <li key={d.place} className="flex items-center justify-between gap-4 border-b border-stone-100 pb-3 text-[15px]">
                  <span className="font-medium">{d.place}</span>
                  <span className="shrink-0 rounded-full bg-sand px-4 py-1.5 text-[13.5px] font-bold text-gold-dark">
                    {d.time}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] text-stone-500">
              Drive times are approximate and vary with traffic and route.
            </p>
          </div>
        </div>
      </section>

      {/* ================================ FAQS ================================ */}
      <FaqSchema faqs={FAQS} />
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
                  {FAQS.map((f, i) => ({ ...f, i }))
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

      {/* ============================ LEAD FORM =============================== */}
      <LeadForm />

      {/* =============================== FOOTER =============================== */}
      <SiteFooter />
    </main>
  );
}
