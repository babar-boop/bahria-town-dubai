/* Contact page (/contact) from Contact_Us.pdf.
   Notes:
   - Office hours (Mon–Fri 9–6, Sat 10–4) are from the PDF — no external
     source; Babar should confirm the real hours.
   - The PDF says the form "will open your email app" (mailto). That needs
     a real team email address, which the site does not have — so the form
     works like the site's other forms (front-end success message) and the
     line is changed to match. If Babar gives a team email, wire mailto.
   - Phone/WhatsApp use the site's existing placeholder +971 50 000 0000
     (wa.me/971500000000), same as the footer — still awaiting the real
     number from Babar.
   - The page's own strategy-session form replaces the shared LeadForm
     (two forms on one page would be redundant). */
"use client";

import { useState } from "react";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { PROJECT_DETAIL_URL } from "../data";

const inputCls =
  "w-full rounded-lg border border-white/60 bg-white/10 px-4 py-3 text-[15px] text-white placeholder:text-white/60 outline-none focus:border-white";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    who: "",
    goals: "",
  });
  const [sent, setSent] = useState(false);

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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-28 pt-20 sm:px-6">
          <h1 className="font-display text-[56px] leading-[1.05] text-white sm:text-[84px]">Get In Touch</h1>
          <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-white/90">
            Get in touch with us, and let&rsquo;s create something exceptional together.
          </p>
        </div>
      </header>

      {/* ============================ FORM SECTION ============================ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: intro + office hours */}
          <div className="pt-2">
            <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-stone-500">
              Send us a message
            </p>
            <h2 className="mt-4 font-display text-[48px] leading-[1.1] text-gold sm:text-[60px]">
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
                <a href="tel:+971500000000" className="font-semibold hover:text-gold-dark">
                  +971 50 000 0000
                </a>
              </p>
              <p className="flex items-center gap-3">
                <span className="text-gold-dark">◈</span>
                <span className="text-stone-600">Dubai, United Arab Emirates</span>
              </p>
            </div>
          </div>

          {/* Right: strategy session form card */}
          <div className="rounded-3xl bg-[#a5835e] p-7 shadow-xl sm:p-9">
            {sent ? (
              <div className="py-14 text-center text-white">
                <p className="font-display text-[32px] leading-tight">Thank you, {form.name}.</p>
                <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-white/85">
                  Your session request is in. Our team will contact you shortly to confirm your strategy
                  session.
                </p>
                <a
                  href="/properties"
                  className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-[14px] font-semibold text-bark hover:bg-gold-light"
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
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (form.name.trim() && form.email.trim() && form.phone.trim()) setSent(true);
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
                    <label className="mb-1.5 block text-[14px] font-medium text-white">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+971"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputCls}
                    />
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
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-white py-3.5 text-[15px] font-semibold text-bark transition hover:bg-gold-light"
                  >
                    Book my session
                  </button>
                </form>
                <a
                  href="https://wa.me/971500000000"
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
