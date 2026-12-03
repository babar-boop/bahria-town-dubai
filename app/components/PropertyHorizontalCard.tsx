"use client";

import Image from "next/image";
import { CARD_DETAIL_URL, getCardPriceLabel } from "../data";
import { CONTACT_PHONE_TEL, buildWhatsAppUrl } from "../lib/contact";

function bedsOf(title: string): string {
  if (title.startsWith("Studio")) return "Studio";
  return title.split(" ")[0];
}

export type HorizontalCardItem = {
  img: string;
  title: string;
  sizeSqft: number;
  handover: string;
  priceAed: number;
};

/** Shared horizontal residence card matching the listing pages (Call / Email / WhatsApp / View Project). */
export default function PropertyHorizontalCard({
  card,
  idx,
  project,
  currentMonthYear,
}: {
  card: HorizontalCardItem;
  idx: number;
  project: string;
  currentMonthYear: string;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="flex flex-col sm:flex-row">
        <a
          href={CARD_DETAIL_URL[idx]}
          className="relative block h-[210px] shrink-0 sm:h-auto sm:w-[320px]"
        >
          <Image
            src={card.img}
            alt={`${card.title} — ${project}, Waada, Dubai South`}
            fill
            className="object-cover"
          />
        </a>
        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-display text-[24px] leading-none text-gold-dark sm:text-[26px]">
                {getCardPriceLabel(card.title)}
              </p>
              <p className="mt-2 text-[14px] text-stone-500">
                {bedsOf(card.title) === "Studio" ? "Studio" : `${bedsOf(card.title)} Beds`} ·{" "}
                {card.sizeSqft.toLocaleString("en-US")} sq ft
              </p>
            </div>
            <span className="rounded-md bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-bark">
              BT Properties
            </span>
          </div>
          <h3 className="mt-3 font-display text-[20px] leading-snug sm:text-[22px]">
            {card.title} | {project} | Waada, Dubai South
          </h3>
          <p className="mt-1 text-[13.5px] text-stone-500">
            Waada, Dubai South · Handover {card.handover} · Payment plan 70/30
          </p>
          <p className="mt-2 text-[12.5px] text-stone-400">
            Listed by BT Properties — prices from the official Waada price list, {currentMonthYear}.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-stone-100 pt-4 text-[13px] sm:gap-6">
            <span>
              <span className="block text-[11px] uppercase tracking-wide text-stone-400">
                Handover
              </span>
              <strong className="mt-0.5 block text-[14px]">{card.handover}</strong>
            </span>
            <span>
              <span className="block text-[11px] uppercase tracking-wide text-stone-400">
                Payment plan
              </span>
              <strong className="mt-0.5 block text-[14px]">70/30</strong>
            </span>
            {card.priceAed >= 2000000 && (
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
                path: CARD_DETAIL_URL[idx],
                itemName: `${card.title} (${project})`,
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
              href={CARD_DETAIL_URL[idx]}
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
  );
}

