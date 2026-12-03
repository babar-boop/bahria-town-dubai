"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { LOCAL_FLAG_ISO2 } from "./flags";
import { CONTACT_PHONE_LOCAL, buildWhatsAppUrl } from "../lib/contact";
import { submitLead } from "../lib/submitLead";

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

export default function MobileActionBar() {
  const pathname = usePathname() || "/";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const [country, setCountry] = useState("ae");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const hasDetectedRef = useRef(false);
  const phoneEditedRef = useRef(false);

  const waHref = buildWhatsAppUrl({ path: pathname });

  useEffect(() => {
    setMounted(true);

    if (!hasDetectedRef.current) {
      hasDetectedRef.current = true;
      const applyDetectedCountry = (code: string) => {
        if (!code || phoneEditedRef.current) return;
        setForm((prev) => ({ ...prev, phone: "" }));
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

    // Safari fallback for light-dismiss when native closedBy is unsupported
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
  }, []);

  const openModal = () => {
    setError("");
    setPhoneError("");
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const syncWhatsAppHref = (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    const livePath =
      typeof window !== "undefined" ? window.location.pathname || pathname : pathname;
    e.currentTarget.href = buildWhatsAppUrl({ path: livePath });
  };

  return (
    <>
      {/* Mobile-only sticky bottom CTA bar (hidden on md and larger screens) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={openModal}
            className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-gold px-3 py-3 text-[13px] font-bold uppercase tracking-wide text-white shadow-sm transition active:scale-[0.99] hover:bg-gold-dark"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M16 11l2 2 4-4" />
            </svg>
            Register Now
          </button>

          <a
            href={waHref}
            onMouseEnter={syncWhatsAppHref}
            onFocus={syncWhatsAppHref}
            onClick={syncWhatsAppHref}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#25d366] px-3 py-3 text-[13px] font-bold uppercase tracking-wide text-white shadow-sm transition active:scale-[0.99] hover:bg-[#1eb856]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>

      {/* Native <dialog> modal for Register Now callback form */}
      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-register-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = "";
        }}
        className="mobile-cta-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[380px] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-0 text-ink shadow-2xl"
      >
        <div className="relative p-6 pb-7">
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close registration form"
            className="absolute right-2 top-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {submitted ? (
            <div className="py-6 text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Thank You
              </p>
              <h1 id="mobile-register-title" className="mt-2 font-display text-[28px] leading-tight text-ink">
                Request Received
              </h1>
              <p className="mt-3 text-[14.5px] leading-relaxed text-stone-600">
                Thank you, {form.name || "friend"}. Our property advisor will contact you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", phone: "" });
                  setPhoneValid(false);
                  phoneEditedRef.current = false;
                  closeModal();
                }}
                className="mt-6 w-full cursor-pointer rounded-lg bg-gold py-3 text-[14px] font-bold uppercase tracking-wider text-white hover:bg-gold-dark"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  Request
                </p>
                <h1 id="mobile-register-title" className="mt-1 text-[22px] font-bold uppercase tracking-wide text-ink">
                  A Call Back
                </h1>
              </div>

              <form
                className="mt-5 space-y-3.5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!form.name.trim() || !form.email.trim() || submitting) return;
                  if (!phoneValid) {
                    setPhoneError("Please enter a valid phone number.");
                    document.getElementById("mobile-cb-phone")?.focus();
                    return;
                  }
                  setPhoneError("");
                  setError("");
                  setSubmitting(true);
                  const result = await submitLead({
                    name: form.name,
                    phone: form.phone,
                    email: form.email,
                    key_requirement: "Request a Call Back",
                    formName: "Mobile Register Now Modal",
                  });
                  setSubmitting(false);
                  if (result.ok) {
                    setSubmitted(true);
                  } else {
                    setError(result.error || "Could not submit your request. Please try again.");
                  }
                }}
              >
                <div>
                  <label htmlFor="mobile-cb-name" className="sr-only">
                    Full Name
                  </label>
                  <input
                    id="mobile-cb-name"
                    name="name"
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-100/90 px-4 py-3 text-[16px] text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="mobile-cb-email" className="sr-only">
                    E-mail
                  </label>
                  <input
                    id="mobile-cb-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="E-mail"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="min-h-[48px] w-full rounded-lg border border-stone-200 bg-stone-100/90 px-4 py-3 text-[16px] text-ink placeholder:text-stone-400 outline-none focus:border-gold focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="mobile-cb-phone" className="sr-only">
                    Phone Number
                  </label>
                  {mounted ? (
                    <PhoneInput
                      key={country}
                      defaultCountry={country}
                      flags={LOCAL_FLAGS}
                      value={form.phone}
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
                        setForm((prev) => ({ ...prev, phone }));
                      }}
                      placeholder={CONTACT_PHONE_LOCAL}
                      className="w-full"
                      inputStyle={{ width: "100%" }}
                      inputProps={{
                        id: "mobile-cb-phone",
                        name: "phone",
                        required: true,
                        autoComplete: "tel",
                        inputMode: "tel",
                        enterKeyHint: "done",
                        "aria-invalid": phoneError ? true : undefined,
                        "aria-describedby": phoneError ? "mobile-cb-phone-error" : undefined,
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
                          "--react-international-phone-background-color": "#ffffff",
                          "--react-international-phone-text-color": "#1c1917",
                          "--react-international-phone-font-size": "max(1rem, 15px)",
                          "--react-international-phone-dropdown-top": "52px",
                          "--react-international-phone-selected-dropdown-item-background-color": "#f3efe9",
                          "--react-international-phone-selected-dropdown-item-text-color": "#1c1917",
                        } as React.CSSProperties
                      }
                    />
                  ) : (
                    <div className="flex min-h-[48px] w-full overflow-hidden rounded-lg border border-stone-200 bg-white">
                      <span
                        aria-hidden="true"
                        className="flex shrink-0 items-center gap-1.5 border-r border-stone-200 px-2.5"
                      >
                        <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
                        <span className="border-x-4 border-t-4 border-x-transparent border-t-stone-500" />
                      </span>
                      <input
                        id="mobile-cb-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder={CONTACT_PHONE_LOCAL}
                        value={form.phone || "+971 "}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-3 text-[16px] text-ink placeholder:text-stone-400 outline-none"
                      />
                    </div>
                  )}
                  {phoneError && (
                    <p id="mobile-cb-phone-error" className="mt-1.5 text-[12.5px] text-red-600" role="alert">
                      {phoneError}
                    </p>
                  )}
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-1 min-h-[48px] w-full cursor-pointer rounded-lg bg-gold py-3.5 text-[14px] font-bold uppercase tracking-wider text-white shadow transition hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Request Now"}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
