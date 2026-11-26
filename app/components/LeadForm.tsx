"use client";

import { useState, useEffect, useRef } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { PROJECTS } from "../data";
import { LOCAL_FLAG_ISO2 } from "./flags";
import { submitLead } from "../lib/submitLead";
import { CONTACT_PHONE_LOCAL } from "../lib/contact";
import DisclaimerSection from "./DisclaimerSection";

/* Local flag images (public/flags/*.svg, twemoji) so the phone field's
   flags render without a CDN at runtime. */
const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

/* Lead form — Full Name, Email and Phone are required; Project is
   optional. PhoneInput mounts after hydration via `mounted` state instead
   of next/dynamic { ssr: false } so SSR never throws BailoutToCSR into
   the initial HTML (view-source) and never calls Date.now() during prerender. */
export default function LeadForm() {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", phoneEntered: false, project: "Any Project" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [country, setCountry] = useState("ae");
  const hasDetectedRef = useRef(false);
  const phoneEditedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    if (hasDetectedRef.current) return;
    hasDetectedRef.current = true;

    const applyDetectedCountry = (code: string) => {
      if (!code || phoneEditedRef.current) return;
      setForm((prev) => ({ ...prev, phone: "", phoneEntered: false }));
      setCountry((prev) => (prev === code ? prev : code));
    };

    // Fast synchronous timezone heuristic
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
    } catch {}

    // Precise real IP-based geolocation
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
          .catch(() => {});
      });
  }, []);

  return (
    <>
      <section id="contact" className="bg-cream py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] sm:p-10">
          <h2 className="text-center font-display text-[32px] sm:text-[36px]">Get Price List / Book a Viewing</h2>
          <p className="mt-2 text-center text-[15px] text-stone-500">
            Leave a request and a broker will contact you today.
          </p>
          {submitted ? (
            <div className="mt-8 rounded-xl bg-green-50 p-6 text-center">
              <p className="text-[17px] font-semibold text-green-800">Request received — thank you, {form.fullName || "friend"}.</p>
              <p className="mt-2 text-[14px] text-green-700">
                Our team will contact you today{form.project !== "Any Project" ? ` about ${form.project}` : ""}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setError("");
                }}
                className="mt-4 cursor-pointer text-[14px] font-medium text-gold-dark underline underline-offset-2"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form
              className="mt-8 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!form.phoneEntered || submitting) return;
                setError("");
                setSubmitting(true);
                const result = await submitLead({
                  name: form.fullName,
                  phone: form.phone,
                  email: form.email,
                  project: form.project,
                  key_requirement: "Get Price List / Book a Viewing",
                  formName: "Get Price List / Book a Viewing",
                });
                setSubmitting(false);
                if (result.ok) {
                  setSubmitted(true);
                } else {
                  setError(result.error || "Could not submit your request. Please try again.");
                }
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Full Name"
                  className="rounded-lg border border-stone-300 px-4 py-3 text-[14px] outline-none focus:border-gold"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email"
                  className="rounded-lg border border-stone-300 px-4 py-3 text-[14px] outline-none focus:border-gold"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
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
                      setForm({ ...form, phone, phoneEntered: localDigits.length >= 4 });
                    }}
                    placeholder={CONTACT_PHONE_LOCAL}
                    className="w-full"
                    inputStyle={{ width: "100%" }}
                    countrySelectorStyleProps={{
                      buttonStyle: { paddingInline: "10px" },
                      dropdownStyleProps: {
                        style: { zIndex: 30, borderRadius: "10px" },
                      },
                    }}
                    style={
                      {
                        "--react-international-phone-height": "48px",
                        "--react-international-phone-border-color": "#d6d3d1",
                        "--react-international-phone-border-radius": "8px",
                        "--react-international-phone-font-size": "max(1rem, 14px)",
                        "--react-international-phone-dropdown-top": "52px",
                        "--react-international-phone-selected-dropdown-item-background-color": "#f3efe9",
                        "--react-international-phone-selected-dropdown-item-text-color": "#1c1917",
                      } as React.CSSProperties
                    }
                  />
                ) : (
                  <div className="flex h-12 w-full overflow-hidden rounded-lg border border-stone-300 bg-white">
                    <span
                      aria-hidden="true"
                      className="flex shrink-0 items-center gap-1.5 border-r border-stone-300 px-2.5"
                    >
                      <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
                      <span className="border-x-4 border-t-4 border-x-transparent border-t-stone-500" />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      inputMode="tel"
                      value={form.phone || "+971 "}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value, phoneEntered: e.target.value.trim().length > 4 })
                      }
                      placeholder={CONTACT_PHONE_LOCAL}
                      className="w-full px-3 text-[14px] outline-none"
                    />
                  </div>
                )}
                <select
                  value={form.project}
                  onChange={(e) => setForm({ ...form, project: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-[14px] outline-none focus:border-gold"
                >
                  <option value="Any Project">Project (Optional)</option>
                  {PROJECTS.filter((p) => p.key !== "waada").map((p) => (
                    <option key={p.key} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>
              {error && (
                <p className="rounded-lg bg-red-50 px-4 py-2.5 text-[13px] text-red-700" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={!form.phoneEntered || submitting}
                className="w-full cursor-pointer rounded-lg bg-gold py-3.5 text-[15px] font-semibold text-white shadow hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
      <DisclaimerSection />
    </>
  );
}
