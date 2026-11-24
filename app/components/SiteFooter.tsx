import Logo from "./Logo";

const EXPLORE_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Villas", href: "/villas" },
  { label: "Apartments", href: "/apartments" },
  { label: "Townhouses", href: "/townhouses" },
  { label: "Buy / Sell", href: "/#contact" },
  { label: "Maintenance", href: "#" },
  { label: "Communities", href: "/community" },
  { label: "Master Plan", href: "/master-plan" },
  { label: "Investment", href: "/investment" },
  { label: "Compare", href: "#" },
  { label: "Insights", href: "/insights" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#141210] text-white">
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
              <li key={l.label}><a href={l.href} className="hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-[18px] text-gold-light">Contact</h3>
          <ul className="mt-5 space-y-2.5 text-[14px] text-white/75">
            <li><a href="tel:+971500000000" className="hover:text-white">+971 50 000 0000</a></li>
            <li><a href="https://wa.me/971500000000" target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp Us</a></li>
            <li>Dubai, United Arab</li>
            <li>Emirates</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-[18px] text-gold-light">Get Started</h3>
          <p className="mt-5 text-[14px] text-white/75">Download Brochure</p>
          <a
            href="/#contact"
            className="mt-4 inline-block rounded-full bg-gold-light px-6 py-2.5 text-[13px] font-medium text-ink hover:bg-white"
          >
            Register Interest
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-[13px] text-white/60 sm:px-6">
          <span>&copy; 2026 bahriatown-dubai.com</span>
          <span>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span className="mx-2">·</span>
            <a href="#" className="hover:text-white">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
