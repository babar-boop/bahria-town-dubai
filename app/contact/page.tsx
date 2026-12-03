/* Contact page (/contact) from Contact_Us.pdf.
   Notes:
   - Office hours (Mon–Fri 9–6, Sat 10–4) are from the PDF — no external
     source; Babar should confirm the real hours.
   - The PDF says the form "will open your email app" (mailto). That needs
     a real team email address, which the site does not have — so the form
     works like the site's other forms (front-end success message) and the
     line is changed to match. If Babar gives a team email, wire mailto.
   - Phone/WhatsApp use the official contact number +971 52 447 4422
     (wa.me/971524474422) shared via app/lib/contact.ts.
   - The page's own strategy-session form replaces the shared LeadForm
     (two forms on one page would be redundant). */
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { LOCAL_FLAG_ISO2 } from "../components/flags";
import { PROJECT_DETAIL_URL } from "../data";
import { submitLead } from "../lib/submitLead";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_LOCAL,
  CONTACT_PHONE_TEL,
  buildWhatsAppUrl,
} from "../lib/contact";

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

const inputCls =
  "min-h-[48px] w-full rounded-lg border border-white/60 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/60 outline-none focus:border-white sm:text-[15px]";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    who: "",
    goals: "",
  });
  const [mounted, setMounted] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [country, setCountry] = useState("ae");
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const hasDetectedRef = useRef(false);
  const phoneEditedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    if (hasDetectedRef.current) return;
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

      if (detected && detected !== "ae") {
        applyDetectedCountry(detected);
      }
    } catch { }

    fetch("https://api.country.is")
      .then((res) => res.json())
      .then((data) => {
        if (data?.country) {
          const code = String(data.country).toLowerCase();
          if (LOCAL_FLAG_ISO2.includes(code)) {
            applyDetectedCountry(code);
          }
        }
      })
      .catch(() => {
        fetch("https://ipwho.is/")
          .then((res) => res.json())
          .then((data) => {
            if (data?.country_code) {
              const code = String(data.country_code).toLowerCase();
              if (LOCAL_FLAG_ISO2.includes(code)) {
                applyDetectedCountry(code);
              }
            }
          })
          .catch(() => { });
      });
  }, []);

  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-community-pool.jpg"
            alt="Community pool at Waada — Bahria Town Dubai"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          <h1 className="font-display text-[36px] leading-[1.08] text-white sm:text-[56px] lg:text-[84px]">Get In Touch</h1>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/90 sm:mt-5 sm:text-[18px]">
            Get in touch with us, and let&rsquo;s create something exceptional together.
          </p>
        </div>
      </header>

      {/* ============================ FORM SECTION ============================ */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid items-start gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: intro + office hours */}
          <div className="min-w-0 pt-2">
            <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-stone-500">
              Send us a message
            </p>
            <h2 className="mt-4 font-display text-[34px] leading-[1.1] text-gold sm:text-[48px] lg:text-[60px]">
              Tell us how
              <br />
              we can help
            </h2>
            <div className="mt-8 border-t border-stone-300 pt-6">
              <p className="max-w-md text-[15.5px] leading-relaxed text-stone-600">
                Fill in the form and our team will get back to you.
              </p>
            </div>

            <div className="mt-10 max-w-md rounded-2xl border border-stone-200 bg-stone-50 p-7">
              <h3 className="font-display text-[30px] leading-tight">
                Office <span className="text-gold">Hours</span>
              </h3>
              <div className="mt-5 space-y-3 border-t border-stone-300 pt-5 text-[15px]">
                <p className="flex items-center justify-between">
                  <span className="text-stone-500">Mon – Fri</span>
                  <strong>9:00 AM – 6:00 PM</strong>
                </p>
                <p className="flex items-center justify-between">
                  <span className="text-stone-500">Sat</span>
                  <strong>10:00 AM – 4:00 PM</strong>
                </p>
              </div>
            </div>

            <div className="mt-10 max-w-md space-y-2 text-[15px]">
              <p className="flex items-center gap-3">
                <span className="text-gold-dark">✆</span>
                <a href={CONTACT_PHONE_TEL} className="font-semibold hover:text-gold-dark">
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <span className="text-gold-dark">◈</span>
                <span className="text-stone-600">Dubai, United Arab Emirates</span>
              </p>
            </div>
          </div>

          {/* Right: strategy session form card */}
          <div className="min-w-0 rounded-3xl bg-[#a5835e] p-5 shadow-xl sm:p-9">
            {sent ? (
              <div className="py-12 text-center text-white sm:py-14">
                <p className="break-words font-display text-[28px] leading-tight sm:text-[32px]">Thank you, {form.name}.</p>
                <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-white/85">
                  Your session request is in. Our team will contact you shortly to confirm your strategy
                  session.
                </p>
                <a
                  href="/properties"
                  className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-7 py-3 text-[14px] font-semibold text-bark hover:bg-gold-light"
                >
                  Browse properties meanwhile
                </a>
              </div>
            ) : (
              <>
                <h2 className="font-display text-[30px] leading-tight text-white">
                  Book your strategy session
                </h2>
                <p className="mt-2 text-[14.5px] text-white/85">
                  Tell us a little about your goals — we&rsquo;ll take it from there.
                </p>
                <form
                  className="mt-7 space-y-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!form.name.trim() || !form.email.trim() || submitting) return;
                    if (!phoneValid) {
                      setPhoneError("Please enter a valid phone number.");
                      document.getElementById("contact-phone")?.focus();
                      return;
                    }
                    setPhoneError("");
                    setError("");
                    setSubmitting(true);
                    const result = await submitLead({
                      name: form.name,
                      phone: form.phone,
                      email: form.email,
                      key_requirement: form.who || "Book Strategy Session",
                      activity_description: form.goals.trim(),
                      formName: "Contact Strategy Session",
                    });
                    setSubmitting(false);
                    if (result.ok) {
                      setSent(true);
                    } else {
                      setError(result.error || "Could not submit your request. Please try again.");
                    }
                  }}
                >
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-white">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-white">Email address</label>
                    <input
                      type="email"
                      placeholder="Your Email Address"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="mb-1.5 block text-[14px] font-medium text-white">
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
                        inputClassName="placeholder:text-white/60 focus-visible:!border-white focus-visible:!outline-2 focus-visible:!outline-white/80 focus-visible:!outline-offset-2"
                        inputStyle={{ width: "100%" }}
                        inputProps={{
                          id: "contact-phone",
                          name: "phone",
                          required: true,
                          autoComplete: "tel",
                          inputMode: "tel",
                          enterKeyHint: "next",
                          "aria-invalid": phoneError ? true : undefined,
                          "aria-describedby": phoneError ? "contact-phone-error" : undefined,
                        }}
                        countrySelectorStyleProps={{
                          buttonClassName:
                            "focus-visible:!outline-2 focus-visible:!outline-white/80 focus-visible:!outline-offset-2",
                          buttonStyle: { paddingInline: "10px" },
                          dropdownStyleProps: {
                            style: { zIndex: 30, width: "min(280px, calc(100vw - 4.5rem))", borderRadius: "10px" },
                          },
                        }}
                        style={
                          {
                            "--react-international-phone-height": "48px",
                            "--react-international-phone-border-radius": "8px",
                            "--react-international-phone-border-color": "rgba(255, 255, 255, 0.6)",
                            "--react-international-phone-background-color": "rgba(255, 255, 255, 0.1)",
                            "--react-international-phone-text-color": "#ffffff",
                            "--react-international-phone-font-size": "max(1rem, 15px)",
                            "--react-international-phone-country-selector-background-color": "rgba(255, 255, 255, 0.1)",
                            "--react-international-phone-country-selector-background-color-hover": "rgba(255, 255, 255, 0.2)",
                            "--react-international-phone-country-selector-arrow-color": "#ffffff",
                            "--react-international-phone-dropdown-top": "52px",
                            "--react-international-phone-dropdown-item-background-color": "#ffffff",
                            "--react-international-phone-dropdown-item-text-color": "#1c1917",
                            "--react-international-phone-dropdown-item-dial-code-color": "#78716c",
                            "--react-international-phone-selected-dropdown-item-background-color": "#f3efe9",
                            "--react-international-phone-selected-dropdown-item-text-color": "#1c1917",
                            "--react-international-phone-selected-dropdown-item-dial-code-color": "#7c6b57",
                          } as React.CSSProperties
                        }
                      />
                    ) : (
                      <div className="flex h-12 w-full overflow-hidden rounded-lg border border-white/60 bg-white/10">
                        <span
                          aria-hidden="true"
                          className="flex shrink-0 items-center gap-1.5 border-r border-white/60 px-2.5"
                        >
                          <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
                          <span className="border-x-4 border-t-4 border-x-transparent border-t-white" />
                        </span>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          inputMode="tel"
                          enterKeyHint="next"
                          placeholder={CONTACT_PHONE_LOCAL}
                          value={form.phone || "+971 "}
                          onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                          className="w-full bg-transparent px-3 text-base text-white placeholder:text-white/60 outline-none sm:text-[15px]"
                        />
                      </div>
                    )}
                    {phoneError && (
                      <p id="contact-phone-error" className="mt-1.5 text-[13px] text-white" role="alert">
                        {phoneError}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-white">
                      What best describes you?
                    </label>
                    <select
                      value={form.who}
                      onChange={(e) => setForm({ ...form, who: e.target.value })}
                      className={`${inputCls} appearance-none [&>option]:text-ink`}
                    >
                      <option value="">Select an option</option>
                      <option value="buying">I&rsquo;m buying a home</option>
                      <option value="investing">I&rsquo;m investing</option>
                      <option value="selling">I&rsquo;m selling a property</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-white">
                      How can we help?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your goals"
                      value={form.goals}
                      onChange={(e) => setForm({ ...form, goals: e.target.value })}
                      className={`${inputCls} resize-y`}
                    />
                  </div>
                  {error && (
                    <p className="rounded-lg bg-red-900/40 px-4 py-2.5 text-[13px] text-white" role="alert">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer rounded-lg bg-white py-3.5 text-[15px] font-semibold text-bark transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Book my session"}
                  </button>
                </form>
                <a
                  href={buildWhatsAppUrl({ path: "/contact" })}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-start gap-4 rounded-xl border border-white/40 p-4 text-white transition hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/60 text-[22px]">
                    ✆
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-semibold">Prefer to message us?</span>
                    <span className="mt-0.5 block text-[13.5px] leading-relaxed text-white/85">
                      Chat on WhatsApp — we typically reply within a few minutes.
                    </span>
                  </span>
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* =============================== FOOTER =============================== */}
      <SiteFooter />
    </main>
  );
}
