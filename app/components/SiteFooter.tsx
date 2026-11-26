"use client";

import { usePathname } from "next/navigation";
import Logo from "./Logo";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  buildWhatsAppUrl,
} from "../lib/contact";

const EXPLORE_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Villas", href: "/villas" },
  { label: "Apartments", href: "/apartments" },
  { label: "Townhouses", href: "/townhouses" },
  { label: "Buy / Sell", href: "/#contact" },
  { label: "Maintenance", href: "/contact" },
  { label: "Communities", href: "/dubai-south-community" },
  { label: "Master Plan", href: "/master-plan" },
  { label: "Prices", href: "/prices" },
  { label: "Payment Plan", href: "/payment-plan" },
  { label: "Investment", href: "/why-invest" },
  { label: "Compare", href: "/properties" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  const pathname = usePathname() || "/";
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
    <footer className="relative z-10 bg-[#141210] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-6 max-w-md text-[13.5px] leading-relaxed text-white/60">
            &copy; 2026 Bahria Town Dubai. All rights reserved. Property information is provided for
            general informational purposes only. Prices, availability, payment plans, specifications,
            and other details are subject to change without prior notice. Images are for illustrative
            purposes only. Please contact Bahria Town Dubai for the latest information.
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
            <li><a href={CONTACT_PHONE_TEL} className="inline-block cursor-pointer transition hover:text-white">{CONTACT_PHONE_DISPLAY}</a></li>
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
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-[13px] text-white/60 sm:px-6">
          <span>&copy; 2026 bahriatown-dubai.com</span>
          <span>
            <a href="/privacy-policy" className="cursor-pointer transition hover:text-white">Privacy Policy</a>
            <span className="mx-2">·</span>
            <a href="/terms-and-conditions" className="cursor-pointer transition hover:text-white">Terms &amp; Conditions</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
