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

export const RECOMMENDED_SEARCHES = [
  { label: "Villas for sale in Waada", href: "/villas" },
  { label: "Apartments for sale in Waada", href: "/apartments" },
  { label: "Townhouses for sale in Waada", href: "/townhouses" },
  { label: "Properties for sale in Waada", href: "/properties" },
];

export const DEFAULT_INVEST_OFF_PLAN = [
  { label: "Altura at Waada", href: "/project/altura" },
  { label: "Altura Phase 2", href: "/project/altura-2" },
  { label: "Cascada 1 at Waada", href: "/project/cascada" },
  { label: "Cascada 2 at Waada", href: "/project/cascada-2" },
  { label: "Rayhan 1 Townhouses", href: "/project/rayhan" },
  { label: "Raima Villas", href: "/project/raima" },
  { label: "Raiha Villas", href: "/project/raiha" },
  { label: "Waada Phase 2", href: "/project/waada-phase-2" },
];

/** Shared controller hook for opening the Listing Alerts modal dialog cleanly from desktop or mobile triggers. */
export function useListingAlertsModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openNonce, setOpenNonce] = useState(0);

  const openAlertModal = () => {
    setOpenNonce((n) => n + 1);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  return { dialogRef, openNonce, openAlertModal };
}

/** Shared sidebar cards: Listing Alerts CTA, Recommended Searches, and Invest in Off Plan links. */
export function ListingSidebarCards({
  onOpenAlerts,
  investLinks = DEFAULT_INVEST_OFF_PLAN,
  showAlertsCard = true,
}: {
  onOpenAlerts?: () => void;
  investLinks?: { label: string; href: string }[];
  showAlertsCard?: boolean;
}) {
  return (
    <>
      {showAlertsCard && onOpenAlerts ? (
        <div className="rounded-2xl bg-bark p-5 text-white shadow-sm sm:p-6">
          <h3 className="font-display text-[22px] leading-snug">
            Be the first to hear about new properties
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-white/85">
            Waada Phase 2 is coming soon. Leave your details and we&rsquo;ll alert you when new
            residences are released.
          </p>
          <button
            type="button"
            onClick={onOpenAlerts}
            className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-white px-6 py-2.5 text-[13.5px] font-semibold text-bark transition hover:bg-gold-light sm:w-auto"
          >
            Get new listing alerts
          </button>
        </div>
      ) : null}

      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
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

      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <h3 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold-dark">
          Invest in Off Plan
        </h3>
        <ul className="mt-4 space-y-1.5 text-[14.5px]">
          {investLinks.map((item) => (
            <li key={`${item.href}-${item.label}`}>
              <a href={item.href} className="inline-block py-1 hover:text-gold-dark hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** Mobile-only placement of the sidebar cards positioned directly above Disclaimer (`SiteFooter`). */
export function MobileSidebarSection({
  onOpenAlerts,
  investLinks,
}: {
  onOpenAlerts?: () => void;
  investLinks?: { label: string; href: string }[];
}) {
  return (
    <section
      aria-label="Listing alerts and related searches"
      className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:hidden"
    >
      <div className="space-y-6">
        <ListingSidebarCards
          onOpenAlerts={onOpenAlerts}
          investLinks={investLinks}
          showAlertsCard={false}
        />
      </div>
    </section>
  );
}

/** Shared accessible `<dialog>` modal for Listing Alerts across listing, category, and blog pages. */
export function ListingAlertsModal({
  dialogRef,
  openNonce = 0,
  idPrefix = "listing-alert",
  propertyType,
  keyRequirement = "Get New Listing Alerts",
  formName = "Get New Listing Alerts Modal",
  subscribedText = "We\u2019ll alert you as soon as new Waada residences and Phase 2 releases open.",
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  openNonce?: number;
  idPrefix?: string;
  propertyType?: string;
  keyRequirement?: string;
  formName?: string;
  subscribedText?: string;
}) {
  const phoneEditedRef = useRef(false);
  const hasDetectedRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [country, setCountry] = useState("ae");
  const [alertForm, setAlertForm] = useState({ name: "", email: "", phone: "" });
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [alertError, setAlertError] = useState("");
  const [alertSubmitting, setAlertSubmitting] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  useEffect(() => {
    setPhoneError("");
    setAlertError("");
  }, [openNonce]);

  useEffect(() => {
    setMounted(true);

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

    const dialog = dialogRef.current;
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
  }, [dialogRef]);

  const closeAlertModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  };

  const titleId = `${idPrefix}-title`;
  const nameId = `${idPrefix}-name`;
  const emailId = `${idPrefix}-email`;
  const phoneId = `${idPrefix}-phone`;
  const phoneErrId = `${idPrefix}-phone-error`;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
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
            <h2 id={titleId} className="mt-2 font-display text-[28px] leading-tight text-ink">
              You&rsquo;re on the List
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-stone-600">
              Thank you, {alertForm.name || "friend"}. {subscribedText}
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
              <h2 id={titleId} className="mt-1 font-display text-[26px] leading-tight text-ink">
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
                  document.getElementById(phoneId)?.focus();
                  return;
                }
                setPhoneError("");
                setAlertError("");
                setAlertSubmitting(true);
                const result = await submitLead({
                  name: alertForm.name,
                  phone: alertForm.phone,
                  email: alertForm.email,
                  ...(propertyType ? { property_type: propertyType } : {}),
                  key_requirement: keyRequirement,
                  formName,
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
                <label htmlFor={nameId} className="mb-1 block text-[13px] font-medium text-stone-700">
                  Full Name
                </label>
                <input
                  id={nameId}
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
                <label htmlFor={emailId} className="mb-1 block text-[13px] font-medium text-stone-700">
                  Email
                </label>
                <input
                  id={emailId}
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
                <label htmlFor={phoneId} className="mb-1 block text-[13px] font-medium text-stone-700">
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
                      id: phoneId,
                      name: "phone",
                      required: true,
                      autoComplete: "tel",
                      inputMode: "tel",
                      enterKeyHint: "done",
                      "aria-invalid": phoneError ? true : undefined,
                      "aria-describedby": phoneError ? phoneErrId : undefined,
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
                        "--react-international-phone-dropdown-top": "52px",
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
                      id={phoneId}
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
                  <p id={phoneErrId} className="mt-1.5 text-[12.5px] text-red-600" role="alert">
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
  );
}

/** Standalone sidebar + modal wrapper (desktop sticky right rail). */
export default function ListingAlertsSidebar({
  investLinks,
  propertyType,
  keyRequirement = "Get New Listing Alerts",
  formName = "Get New Listing Alerts Modal (Blog)",
}: {
  investLinks?: { label: string; href: string }[];
  propertyType?: string;
  keyRequirement?: string;
  formName?: string;
} = {}) {
  const { dialogRef, openNonce, openAlertModal } = useListingAlertsModal();

  return (
    <>
      <aside className="hidden min-w-0 space-y-6 lg:sticky lg:top-6 lg:block">
        <ListingSidebarCards onOpenAlerts={openAlertModal} investLinks={investLinks} />
      </aside>
      <ListingAlertsModal
        dialogRef={dialogRef}
        openNonce={openNonce}
        idPrefix="blog-listing-alert"
        propertyType={propertyType}
        keyRequirement={keyRequirement}
        formName={formName}
      />
    </>
  );
}
