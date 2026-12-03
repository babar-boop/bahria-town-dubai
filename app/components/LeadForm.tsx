"use client";

import { useState } from "react";
import { PROJECTS } from "../data";
import { submitLead } from "../lib/submitLead";
import DetectedPhoneInput from "./DetectedPhoneInput";

/* Lead form — Full Name, Email and Phone are required; Project is
   optional. DetectedPhoneInput mounts after hydration so SSR never
   throws BailoutToCSR into the initial HTML (view-source). */
export default function LeadForm({
  subtitle = "Leave a request and a broker will contact you today.",
}: {
  subtitle?: string;
} = {}) {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", phoneEntered: false, project: "Any Project" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <section id="contact" className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] sm:p-10">
          <h2 className="text-center font-display text-[28px] leading-tight sm:text-[36px]">Get Price List / Book a Viewing</h2>
          <p className="mt-2 text-center text-[15px] text-stone-500">
            {subtitle}
          </p>
          {submitted ? (
            <div className="mt-8 rounded-xl bg-green-50 p-6 text-center">
              <p className="break-words text-[17px] font-semibold text-green-800">Request received — thank you, {form.fullName || "friend"}.</p>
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
                  onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="Full Name"
                  className="min-h-[48px] w-full rounded-lg border border-stone-300 px-4 py-3 text-base outline-none focus:border-gold sm:text-[14px]"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="Email"
                  className="min-h-[48px] w-full rounded-lg border border-stone-300 px-4 py-3 text-base outline-none focus:border-gold sm:text-[14px]"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <DetectedPhoneInput
                  value={form.phone}
                  onChange={(phone, phoneEntered) =>
                    setForm((prev) => ({ ...prev, phone, phoneEntered }))
                  }
                />
                <select
                  value={form.project}
                  onChange={(e) => setForm((prev) => ({ ...prev, project: e.target.value }))}
                  className="min-h-[48px] w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-base outline-none focus:border-gold sm:text-[14px]"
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
  );
}
