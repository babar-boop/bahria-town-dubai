"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "react-international-phone/style.css";
import { PROJECTS } from "../data";
import { LOCAL_FLAG_ISO2 } from "./flags";

/* Local flag images (public/flags/*.svg, twemoji) so the phone field's
   flags render without a CDN at runtime. */
const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

/* PhoneInput is loaded client-only (ssr: false): react-international-phone
   calls Date.now() during render, which breaks Next.js static prerendering
   of the home / about pages. The flag + dial-code field renders in the
   browser only. */
const PhoneInput = dynamic(
  () => import("react-international-phone").then((m) => m.PhoneInput),
  { ssr: false },
);

/* Lead form — Full Name, Email and Phone are required; Project is
   optional. The phone field uses react-international-phone (v4.8.0):
   flag + country dial code dropdown, default UAE (+971). Front-end only
   for now: on submit it shows a confirmation (demo note included) —
   connect it to the CRM / WhatsApp when live. */
export default function LeadForm() {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", phoneEntered: false, project: "Any Project", verified: false });
  const [submitted, setSubmitted] = useState(false);

  return (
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
                Our team will contact you today{form.project !== "Any Project" ? ` about ${form.project}` : ""}. (Demo form — connect it to your CRM / WhatsApp when you go live.)
              </p>
              <button onClick={() => setSubmitted(false)} className="mt-4 text-[14px] font-medium text-gold-dark underline underline-offset-2">
                Send another request
              </button>
            </div>
          ) : (
            <form
              className="mt-8 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.verified || !form.phoneEntered) return;
                setSubmitted(true);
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
                <PhoneInput
                  defaultCountry="ae"
                  flags={LOCAL_FLAGS}
                  value={form.phone}
                  onChange={(phone, meta) =>
                    setForm({ ...form, phone, phoneEntered: meta.inputValue.trim().length > 0 })
                  }
                  placeholder="50 000 0000"
                  className="w-full"
                  inputStyle={{ width: "100%" }}
                  style={
                    {
                      "--react-international-phone-height": "48px",
                      "--react-international-phone-border-color": "#d6d3d1",
                      "--react-international-phone-border-radius": "8px",
                      "--react-international-phone-font-size": "14px",
                    } as React.CSSProperties
                  }
                />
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
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-stone-300 px-4 py-3">
                <input
                  type="checkbox"
                  checked={form.verified}
                  onChange={(e) => setForm({ ...form, verified: e.target.checked })}
                  className="h-5 w-5 accent-gold"
                />
                <span className="text-[13px] text-stone-600">I&rsquo;m not a robot — verify before submitting</span>
              </label>
              <p className="text-[13px]">
                <a href="#" className="text-stone-400 underline underline-offset-2">Privacy Policy</a>
              </p>
              <button
                type="submit"
                disabled={!form.verified || !form.phoneEntered}
                className="w-full rounded-lg bg-gold py-3.5 text-[15px] font-semibold text-white shadow hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
