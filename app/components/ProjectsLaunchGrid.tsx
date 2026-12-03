"use client";

import { useState } from "react";
import Image from "next/image";
import { PROPERTY_DETAILS } from "../data";

export const PROJECT_SALE_TABS = ["All", "Apartment", "Villa", "Townhouse"] as const;

export const PROJECT_SLUGS_BY_TAB: Record<(typeof PROJECT_SALE_TABS)[number], string[]> = {
  All: ["waada", "altura", "altura-2", "cascada", "cascada-2", "raima", "raiha", "rayhan"],
  Apartment: ["waada", "altura", "altura-2", "cascada", "cascada-2"],
  Villa: ["raima", "raiha"],
  Townhouse: ["rayhan"],
};

function formatPlanLabel(plan?: string) {
  if (plan === "soon") return "Update Soon";
  return "70/30";
}

/** Shared filterable 3-column Waada project cards section used on /projects and /why-invest. */
export default function ProjectsLaunchGrid({
  sectionId = "projects-list",
  className = "mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10",
  heading,
  description = "Discover the latest new launches in Dubai South by BT Properties, Altura, Cascada, Rayhan 1, Raima and Raiha in Waada, Studio to 6-bed modern apartments, townhouses and villas, flexible 70/30 payment plans and handover from Q4 2028, to Q1 2029. Be the very first to own tomorrow\u2019s Dubai South, today.",
  footer,
}: {
  sectionId?: string;
  className?: string;
  heading?: React.ReactNode;
  description?: string;
  footer?: React.ReactNode;
}) {
  const [saleTab, setSaleTab] = useState<(typeof PROJECT_SALE_TABS)[number]>("All");

  const visibleSale = PROJECT_SLUGS_BY_TAB[saleTab]
    .map((slug) => PROPERTY_DETAILS[slug])
    .filter(Boolean);

  return (
    <section id={sectionId} className={className}>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <h2 className="font-display text-[32px] leading-tight sm:text-[42px] lg:text-[46px]">
          {heading || (
            <>
              Latest New Launches in <span className="text-gold">Dubai South</span>
            </>
          )}
        </h2>
        <span className="text-[15px] font-medium text-stone-500">
          {visibleSale.length} {visibleSale.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {description && (
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-stone-600">
          {description}
        </p>
      )}

      <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3">
        {PROJECT_SALE_TABS.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setSaleTab(t)}
            className={`min-h-[44px] cursor-pointer rounded-full px-6 py-2.5 text-[14px] font-medium transition sm:px-8 sm:text-[15px] ${
              saleTab === t
                ? "bg-bark text-white shadow"
                : "border border-stone-300 bg-white text-ink hover:border-gold"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleSale.map((p) => (
          <a
            key={p.slug}
            href={`/project/${p.slug}`}
            className="group relative block overflow-hidden rounded-xl shadow-lg"
          >
            <Image
              src={p.hero}
              alt={p.name}
              width={1200}
              height={800}
              className="h-[400px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
            <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">
              Offplan Project
            </span>
            <span className="absolute right-4 top-4 rounded-md bg-white px-3 py-1.5 text-[12px] font-bold tracking-wide text-ink">
              BT PROPERTIES
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="font-display text-[24px] uppercase leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] sm:text-[26px]">
                {p.name}
              </p>
              <p className="mt-1 text-[13px] text-white/85">&bull; Dubai South</p>
              <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/40 pt-4 text-[13px]">
                <span className="shrink-0">
                  <span className="block text-white/75">Plan</span>
                  <strong className="mt-0.5 block text-[15px] sm:text-[16px]">
                    {formatPlanLabel(p.paymentPlan)}
                  </strong>
                </span>
                <span className="shrink-0">
                  <span className="block text-white/75">Handover</span>
                  <strong className="mt-0.5 block text-[15px] sm:text-[16px]">{p.handover || "TBA"}</strong>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-white/75">Price</span>
                  <strong className="mt-0.5 block text-[15px] sm:text-[16px]">Ask For Price</strong>
                </span>
              </div>
              <span className="mt-4 block rounded-lg bg-white py-3 text-center text-[14px] font-semibold text-gold-dark transition group-hover:bg-gold-light">
                View Project
              </span>
            </div>
          </a>
        ))}
      </div>

      {footer}
    </section>
  );
}

