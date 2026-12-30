export default function DisclaimerSection() {
  return (
    <>
      <section aria-label="RERA Registered Partner" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="rounded-3xl border border-stone-200/80 bg-sand/70 p-6 sm:p-8">
          <div className="flex flex-col items-start gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fs-advisory-logo.svg"
              alt="FS Advisory"
              width={300}
              height={70}
              className="h-11 w-auto sm:h-12"
            />
            <p className="max-w-3xl text-[14.5px] leading-[1.75] text-stone-700">
              FS Real Estate Advisory is a RERA-registered agency in Dubai, helping buyers find the
              right off-plan property with clear prices, payment plans and honest guidance from
              enquiry to handover.
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-[13px] font-medium tracking-wide text-gold-dark">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.5 12l1.8 1.8 3.7-3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>RERA ORN 58918</span>
            </div>
          </div>
        </div>
      </section>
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
    </>
  );
}

