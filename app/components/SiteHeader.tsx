"use client";

import { useState } from "react";
import { PROJECTS, PROJECT_DETAIL_URL } from "../data";
import Logo from "./Logo";

/* Floating pill nav, shared by the home and About pages.
   `homePrefix` is "" on the home page and "/" on other pages, so section
   anchors (#why-invest, #faqs, #contact…) always land on the home page.
   `onProjectSelect` runs when a project is picked from the dropdown:
   on the home page it filters the Price Overview; on other pages it
   navigates to the home page's price section.
   `light` renders the pill white with dark text (property detail page,
   whose top is white instead of a dark hero); the logo switches to its
   ink-wordmark version. Default is the dark glass pill. */
const PROPERTY_TYPES = [
  { label: "Properties", href: "/properties" },
  { label: "Apartments", href: "/apartments" },
  { label: "Villas", href: "/villas" },
  { label: "Townhouses", href: "/townhouses" },
];

export default function SiteHeader({
  homePrefix,
  onProjectSelect,
  light = false,
  hideAppointment = false,
}: {
  homePrefix: string;
  onProjectSelect?: (key: string | null) => void;
  light?: boolean;
  hideAppointment?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [propertyTypesOpen, setPropertyTypesOpen] = useState(false);
  const [mobilePropertyTypesOpen, setMobilePropertyTypesOpen] = useState(false);

  /* Every dropdown item opens its project's detail page
     (PROJECT_DETAIL_URL in data.ts) — Waada master → /community,
     the rest → /properties/<slug>. */
  const pick = (key: string) => {
    setProjectsOpen(false);
    setMenuOpen(false);
    if (onProjectSelect) onProjectSelect(key);
  };

  const linkCls = light ? "text-stone-600 hover:text-ink" : "text-white/90 hover:text-white";
  const btnCls = light ? "text-ink hover:text-gold-dark" : "text-white hover:text-white";

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>, closeMenu = false) => {
    if (closeMenu) setMenuOpen(false);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      e.preventDefault();
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative z-30 mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6">
      <nav
        className={`flex items-center justify-between gap-4 rounded-full px-4 py-2.5 sm:px-6 ${light
          ? "border border-stone-200 bg-white shadow-[0_2px_24px_rgba(0,0,0,0.07)]"
          : "border border-white/25 bg-white/10 backdrop-blur-md"
          }`}
      >
        <a
          href={`${homePrefix}#contact`}
          onClick={(e) => handleContactClick(e)}
          className={`hidden items-center gap-2 text-[13px] md:flex ${linkCls}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
            <path d="M5 4h4l2 5-2.5 1.5a12 12 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" strokeLinejoin="round" />
          </svg>
          Request a Call
        </a>
        <div className={`hidden items-center gap-7 text-[13px] lg:flex ${light ? "text-stone-600" : "text-white/90"}`}>
          <a href="/about" className={linkCls}>About us</a>
          <a href="/why-invest" className={linkCls}>Why Invest</a>
          <div
            className="relative group py-2"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <a
              href="/projects"
              onClick={() => {
                setProjectsOpen(false);
                setMenuOpen(false);
              }}
              aria-expanded={projectsOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 cursor-pointer ${btnCls}`}
            >
              Projects
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`h-3 w-3 transition-transform ${projectsOpen ? "rotate-180" : "group-hover:rotate-180"}`}
              >
                <path d="M6 9l6 6 6-6z" />
              </svg>
            </a>
            <div
              className={`absolute left-0 top-full z-50 pt-1 w-72 ${projectsOpen ? "block" : "hidden group-hover:block"
                }`}
            >
              <div className="overflow-hidden rounded-xl bg-white py-2 text-ink shadow-xl ring-1 ring-black/10">
                {PROJECTS.map((p) => {
                  const href = PROJECT_DETAIL_URL[p.key] || `/project/${p.key}`;
                  return (
                    <a
                      key={p.key}
                      href={href}
                      onClick={() => {
                        setProjectsOpen(false);
                        setMenuOpen(false);
                        if (onProjectSelect) onProjectSelect(p.key);
                      }}
                      className="block w-full whitespace-nowrap px-4 py-2.5 text-left text-[14px] font-medium text-ink transition hover:bg-sand hover:text-gold-dark cursor-pointer"
                    >
                      {p.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <Logo light={light} />
        <div className={`hidden items-center gap-7 text-[13px] lg:flex ${light ? "text-stone-600" : "text-white/90"}`}>
          <a href="/blog" className={linkCls}>Blogs</a>
          <div
            className="relative group py-2"
            onMouseEnter={() => setPropertyTypesOpen(true)}
            onMouseLeave={() => setPropertyTypesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setPropertyTypesOpen(!propertyTypesOpen)}
              aria-expanded={propertyTypesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 cursor-pointer ${btnCls}`}
            >
              Property Type
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`h-3 w-3 transition-transform ${propertyTypesOpen ? "rotate-180" : "group-hover:rotate-180"}`}
              >
                <path d="M6 9l6 6 6-6z" />
              </svg>
            </button>
            <div
              className={`absolute left-0 top-full z-50 pt-1 w-56 ${propertyTypesOpen ? "block" : "hidden group-hover:block"
                }`}
            >
              <div className="overflow-hidden rounded-xl bg-white py-2 text-ink shadow-xl ring-1 ring-black/10">
                {PROPERTY_TYPES.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setPropertyTypesOpen(false);
                      setMenuOpen(false);
                    }}
                    className="block w-full whitespace-nowrap px-4 py-2.5 text-left text-[14px] font-medium text-ink transition hover:bg-sand hover:text-gold-dark cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {!hideAppointment && (
            <a
              href={`${homePrefix}#contact`}
              onClick={(e) => handleContactClick(e)}
              className={`hidden rounded-full px-5 py-2 text-[13px] font-medium shadow sm:block ${light ? "bg-gold text-white hover:bg-gold-dark" : "bg-white text-ink hover:bg-gold-light"
                }`}
            >
              Make an Appointment
            </a>
          )}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border lg:hidden ${light ? "border-stone-300 text-ink" : "border-white/40 text-white"}`}
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div
          className={`mt-3 rounded-3xl border p-5 backdrop-blur-md lg:hidden ${light ? "border-stone-200 bg-white text-ink shadow-xl" : "border-white/25 bg-black/70 text-white"
            }`}
        >
          <div className="flex flex-col gap-1.5 text-[15px]">
            <a href="/about" onClick={() => setMenuOpen(false)} className="flex min-h-[44px] items-center">About us</a>
            <a href="/why-invest" onClick={() => setMenuOpen(false)} className="flex min-h-[44px] items-center">Why Invest</a>
            <div>
              <div className="flex w-full items-center justify-between">
                <a
                  href="/projects"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] flex-1 items-center"
                >
                  Projects
                </a>
                <button
                  type="button"
                  onClick={() => setMobileProjectsOpen(!mobileProjectsOpen)}
                  aria-expanded={mobileProjectsOpen}
                  aria-label="Toggle projects menu"
                  className="flex h-11 w-11 shrink-0 items-center justify-center"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className={`h-4 w-4 transition-transform ${mobileProjectsOpen ? "rotate-180" : ""}`}>
                    <path d="M6 9l6 6 6-6z" />
                  </svg>
                </button>
              </div>
              {mobileProjectsOpen && (
                <div className={`mt-2 flex flex-col gap-1 rounded-2xl p-2 text-[14px] ${light ? "bg-sand" : "bg-white/10"}`}>
                  {PROJECTS.map((p) => {
                    const href = PROJECT_DETAIL_URL[p.key] || `/project/${p.key}`;
                    return (
                      <a
                        key={p.key}
                        href={href}
                        onClick={() => {
                          setProjectsOpen(false);
                          setMenuOpen(false);
                          if (onProjectSelect) onProjectSelect(p.key);
                        }}
                        className={`rounded-lg px-3 py-2 text-left block cursor-pointer transition ${light ? "hover:bg-white text-ink" : "hover:bg-white/10 text-white"}`}
                      >
                        <span className="block font-medium">{p.name}</span>
                        <span className={`block text-[12px] ${light ? "text-stone-500" : "text-white/60"}`}>
                          {p.from} · Handover {p.handover}
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
            <a href="/blog" onClick={() => setMenuOpen(false)} className="flex min-h-[44px] items-center">Blogs</a>
            <div>
              <button
                onClick={() => setMobilePropertyTypesOpen(!mobilePropertyTypesOpen)}
                aria-expanded={mobilePropertyTypesOpen}
                className="flex min-h-[44px] w-full items-center justify-between"
              >
                Property Type
                <svg viewBox="0 0 24 24" fill="currentColor" className={`h-4 w-4 transition-transform ${mobilePropertyTypesOpen ? "rotate-180" : ""}`}>
                  <path d="M6 9l6 6 6-6z" />
                </svg>
              </button>
              {mobilePropertyTypesOpen && (
                <div className={`mt-2 flex flex-col gap-1 rounded-2xl p-2 text-[14px] ${light ? "bg-sand" : "bg-white/10"}`}>
                  {PROPERTY_TYPES.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setPropertyTypesOpen(false);
                        setMenuOpen(false);
                      }}
                      className={`rounded-lg px-3 py-2 text-left block cursor-pointer transition font-medium ${light ? "hover:bg-white text-ink" : "hover:bg-white/10 text-white"}`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {!hideAppointment && (
              <a
                href={`${homePrefix}#contact`}
                onClick={(e) => handleContactClick(e, true)}
                className={`rounded-full px-5 py-2.5 text-center font-medium ${light ? "bg-gold text-white" : "bg-white text-ink"}`}
              >
                Make an Appointment
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
