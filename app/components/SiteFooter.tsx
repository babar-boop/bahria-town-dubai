"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import DisclaimerSection from "./DisclaimerSection";
import { buildWhatsAppUrl } from "../lib/contact";
import { getTrakheesiQrByPath } from "../lib/trakheesiQr";

const EXPLORE_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Villas", href: "/villas" },
  { label: "Apartments", href: "/apartments" },
  { label: "Townhouses", href: "/townhouses" },
  { label: "Communities", href: "/dubai-south-community" },
  { label: "Master Plan", href: "/master-plan" },
  { label: "Prices", href: "/prices" },
  { label: "Payment Plan", href: "/payment-plan" },
  { label: "Investment", href: "/why-invest" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const subscribeNoop = () => () => {};
const getCurrentYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export default function SiteFooter() {
  const pathname = usePathname() || "/";
  const year = useSyncExternalStore(subscribeNoop, getCurrentYear, getServerYear);
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const showDisclaimer = normalizedPath !== "/thank-you";
  const trakheesiQr = getTrakheesiQrByPath(normalizedPath);
  const waHref = buildWhatsAppUrl({ path: pathname });

  const syncWhatsAppHref = (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    const livePath =
      typeof window !== "undefined" ? window.location.pathname || pathname : pathname;
    e.currentTarget.href = buildWhatsAppUrl({ path: livePath });
  };

  const handleFormLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      e.preventDefault();
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {showDisclaimer && <DisclaimerSection />}
      <footer className="relative z-10 bg-[#141210] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/75">
            BT Properties is the international arm of Bahria Town, founded in 1995.
          </p>
        </div>
        <div>
          <h3 className="font-display text-[18px] text-gold-light">Explore</h3>
          <ul className="mt-5 space-y-2.5 text-[13px] uppercase tracking-wide text-white/75">
            {EXPLORE_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="inline-block cursor-pointer transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-[18px] text-gold-light">Contact</h3>
          <ul className="mt-5 space-y-2.5 text-[14px] text-white/75">
            <li>
              <a
                href={waHref}
                onMouseEnter={syncWhatsAppHref}
                onFocus={syncWhatsAppHref}
                onClick={syncWhatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="inline-block cursor-pointer transition hover:text-white"
              >
                WhatsApp Us
              </a>
            </li>
            <li>Dubai, United Arab Emirates</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-[18px] text-gold-light">Get Started</h3>
          <a
            href="/#contact"
            onClick={handleFormLinkClick}
            className="mt-5 block cursor-pointer text-[14px] text-white/75 transition hover:text-white"
          >
            Download Brochure
          </a>
          <a
            href="/#contact"
            onClick={handleFormLinkClick}
            className="mt-4 inline-block cursor-pointer rounded-full bg-gold-light px-6 py-2.5 text-[13px] font-medium text-ink transition hover:bg-white"
          >
            Register Interest
          </a>
          {trakheesiQr && (
            <div className="mt-8">
              <a
                href={trakheesiQr.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${trakheesiQr.label} on DLD Trakheesi`}
                className="inline-flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/5 p-3 transition hover:border-gold-light/50 hover:bg-white/10"
              >
                <span className="shrink-0 rounded-xl bg-white p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={trakheesiQr.src}
                    alt={`${trakheesiQr.label} Trakheesi QR Code`}
                    width={96}
                    height={96}
                    className="h-24 w-24 object-contain"
                  />
                </span>
                <span className="text-left">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                    DLD Verified
                  </span>
                  <span className="mt-1 block text-[13px] font-medium leading-snug text-white">
                    {trakheesiQr.label}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-white/65">
                    Project #{trakheesiQr.projectNo}
                  </span>
                  <span className="mt-1.5 block text-[11px] text-white/55">
                    Scan or click to verify
                  </span>
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-[13px] text-white/60 sm:px-6">
          <span>&copy; {year} bahriatown-dubai.com</span>
          <span>
            <a href="/privacy-policy" className="cursor-pointer transition hover:text-white">Privacy Policy</a>
            <span className="mx-2">·</span>
            <a href="/terms-and-conditions" className="cursor-pointer transition hover:text-white">Terms &amp; Conditions</a>
          </span>
        </div>
      </div>
    </footer>
    </>
  );
}
