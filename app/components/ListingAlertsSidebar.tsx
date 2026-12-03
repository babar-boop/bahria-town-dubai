"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { LOCAL_FLAG_ISO2 } from "./flags";
import { submitLead } from "../lib/submitLead";
import { CONTACT_PHONE_LOCAL } from "../lib/contact";

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

const RECOMMENDED_SEARCHES = [
  { label: "Villas for sale in Waada", href: "/villas" },
  { label: "Apartments for sale in Waada", href: "/apartments" },
  { label: "Townhouses for sale in Waada", href: "/townhouses" },
  { label: "Properties for sale in Waada", href: "/properties" },
];

const INVEST_OFF_PLAN = [
  { label: "Altura at Waada", href: "/project/altura" },
  { label: "Altura Phase 2", href: "/project/altura-2" },
  { label: "Cascada 1 at Waada", href: "/project/cascada" },
  { label: "Cascada 2 at Waada", href: "/project/cascada-2" },
  { label: "Rayhan 1 Townhouses", href: "/project/rayhan" },
  { label: "Raima Villas", href: "/project/raima" },
  { label: "Raiha Villas", href: "/project/raiha" },
  { label: "Waada Phase 2", href: "/project/waada-phase-2" },
];

export default function ListingAlertsSidebar() {
  const alertDialogRef = useRef<HTMLDialogElement>(null);
  const phoneEditedRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [country, setCountry] = useState("ae");
  const [alertForm, setAlertForm] = useState({ name: "", email: "", phone: "" });
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [alertError, setAlertError] = useState("");
  const [alertSubmitting, setAlertSubmitting] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openAlertModal = () => {
    const dialog = alertDialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
  };

  const closeAlertModal = () => {
    const dialog = alertDialogRef.current;
    if (dialog?.open) dialog.close();
  };

  return (
    <>
      <aside className="min-w-0 space-y-6 lg:sticky lg:top-6">
        <div className="rounded-2xl bg-bark p-5 text-white sm:p-6">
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
            className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-white px-6 py-2.5 text-[13.5px] font-semibold text-bark transition hover:bg-gold-light sm:w-auto"
          >
            Get new listing alerts
          </button>
        </div>

        <div className="rounded-2xl border border-stone-200 p-5 sm:p-6">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
            Recommended searches
          </h3>
          <ul className="mt-4 space-y-1.5 text-[14.5px]">
            {RECOMMENDED_SEARCHES.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-1 hover:text-gold-dark hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-stone-200 p-5 sm:p-6">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
            Invest in Off Plan
          </h3>
          <ul className="mt-4 space-y-1.5 text-[14.5px]">
            {INVEST_OFF_PLAN.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-1 hover:text-gold-dark hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <dialog
        ref={alertDialogRef}
        aria-labelledby="blog-listing-alert-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (alertDialogRef.current) alertDialogRef.current.returnValue = "";
        }}
        className="mobile-cta-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[400px] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-0 text-ink shadow-2xl"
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
              <h2 id="blog-listing-alert-title" className="mt-2 font-display text-[28px] leading-tight text-ink">
                You&rsquo;re on the List
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-stone-600">
                Thank you, {alertForm.name || "friend"}. We&rsquo;ll alert you as soon as new Waada
                residences and Phase 2 releases open.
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
                <h2 id="blog-listing-alert-title" className="mt-1 font-display text-[26px] leading-tight text-ink">
                  Get New Listing Alerts
                </h2>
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
                    document.getElementById("blog-listing-alert-phone")?.focus();
                    return;
                  }
                  setPhoneError("");
                  setAlertError("");
                  setAlertSubmitting(true);
                  const result = await submitLead({
                    name: alertForm.name,
                    phone: alertForm.phone,
                    email: alertForm.email,
                    key_requirement: "Get New Listing Alerts",
                    formName: "Get New Listing Alerts Modal (Blog)",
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
                  <label htmlFor="blog-listing-alert-name" className="mb-1 block text-[13px] font-medium text-stone-700">
                    Full Name
                  </label>
                  <input
                    id="blog-listing-alert-name"
                    name="name"
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Your full name"
                    value={alertForm.name}
                    onChange={(e) => setAlertForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-base text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white sm:text-[15px]"
                  />
                </div>

                <div>
                  <label htmlFor="blog-listing-alert-email" className="mb-1 block text-[13px] font-medium text-stone-700">
                    Email
                  </label>
                  <input
                    id="blog-listing-alert-email"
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
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-base text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white sm:text-[15px]"
                  />
                </div>

                <div>
                  <label htmlFor="blog-listing-alert-phone" className="mb-1 block text-[13px] font-medium text-stone-700">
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
                        id: "blog-listing-alert-phone",
                        name: "phone",
                        required: true,
                        autoComplete: "tel",
                        inputMode: "tel",
                        enterKeyHint: "done",
                        "aria-invalid": phoneError ? true : undefined,
                        "aria-describedby": phoneError ? "blog-listing-alert-phone-error" : undefined,
                      }}
                      countrySelectorStyleProps={{
                        buttonStyle: { paddingInline: "10px" },
                        dropdownStyleProps: {
                          style: {
                            zIndex: 50,
                            top: "auto",
                            bottom: "52px",
                            maxHeight: "185px",
                            width: "min(280px, calc(100vw - 4.5rem))",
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
                        id="blog-listing-alert-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder={CONTACT_PHONE_LOCAL}
                        value={alertForm.phone || "+971 "}
                        onChange={(e) => setAlertForm((prev) => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-transparent px-3 text-base text-ink placeholder:text-stone-400 outline-none sm:text-[15px]"
                      />
                    </div>
                  )}
                  {phoneError && (
                    <p id="blog-listing-alert-phone-error" className="mt-1.5 text-[12.5px] text-red-600" role="alert">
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
    </>
  );
}

