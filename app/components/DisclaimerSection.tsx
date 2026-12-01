export default function DisclaimerSection() {
  return (
    <section id="disclaimer" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-stone-200/80 bg-sand/70 p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5M12 16h.01" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h2 className="font-display text-[22px] font-semibold tracking-wide text-ink uppercase">
              DISCLAIMER
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.75] text-stone-700">
              This is not the official website of BT Properties. All property information is
              provided for guidance and is confirmed in writing before any booking. We inform that
              all property information provided on this website is for general guidance only and
              does not constitute a formal offer. Prices, availability, and property details may
              change at any time without prior notice. Images are for illustrative purposes and may
              not reflect actual properties. For the most accurate and up-to-date information, please
              contact us directly through the details provided on the website.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

