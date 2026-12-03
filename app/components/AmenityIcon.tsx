/* Amenities data + line icons, used across the site.
   Updated with project-specific amenities requested for SEO. */

export const AMENITIES = [
  { name: "State-of-the-art fitness center", icon: "fitness" },
  { name: "Outdoor gym & yoga studio", icon: "yoga" },
  { name: "Adult infinity pool", icon: "pool" },
  { name: "Children’s pool and water play zone", icon: "water-play" },
  { name: "Rooftop terrace with panoramic views", icon: "rooftop" },
  { name: "Landscaped gardens", icon: "gardens" },
  { name: "Games court and multi-use sports area", icon: "sports" },
  { name: "BBQ areas", icon: "bbq" },
  { name: "Children’s play zone", icon: "play" },
  { name: "Concierge and 24/7 security", icon: "security" },
  { name: "Smart parking", icon: "parking" },
  { name: "High-speed elevators", icon: "elevator" },
];

export default function AmenityIcon({ kind }: { kind: string }) {
  const common = "w-8 h-8 sm:w-9 sm:h-9 shrink-0 text-gold-dark";
  const paths: Record<string, React.ReactNode> = {
    fitness: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" strokeLinecap="round" />
      </svg>
    ),
    yoga: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="12" cy="4.5" r="2" />
        <path d="M12 7.5v6M8 10l4 2 4-2M5 19l4-3 3 1.5 3-1.5 4 3M9 20.5h6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    pool: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M2 14c2-1 4-1 6 0s4 1 6 0 4-1 6 0M2 18c2-1 4-1 6 0s4 1 6 0 4-1 6 0" strokeLinecap="round" />
        <path d="M17 6a2 2 0 100-4 2 2 0 000 4zM16 8l-3 3-3-1M13 11l2 3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    "water-play": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M12 3v2M12 11a4 4 0 100-8 4 4 0 000 8z" strokeLinecap="round" />
        <path d="M3 17c2-1 4-1 6 0s4 1 6 0 4-1 6 0M3 20c2-1 4-1 6 0s4 1 6 0 4-1 6 0" strokeLinecap="round" />
        <circle cx="8" cy="8" r="1.5" />
        <circle cx="16" cy="8" r="1.5" />
      </svg>
    ),
    rooftop: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M3 21h18M5 21V9l7-5 7 5v12M9 13h6M12 9v4M18 4l3 3M17 17h2M5 17h2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    gardens: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="12" cy="7" r="2.5" />
        <path d="M12 2.5v2M12 9.5v2M7.5 7h2M14.5 7h2M8.8 3.8l1.4 1.4M13.8 8.8l1.4 1.4M8.8 10.2l1.4-1.4M13.8 5.2l1.4-1.4" strokeLinecap="round" />
        <path d="M12 11.5v9.5" strokeLinecap="round" />
        <path d="M12 17c-2.5 0-4.5-1.8-4.5-3.5 2.5 0 4.5 1.5 4.5 3.5zM12 15c2.5 0 4.5-1.8 4.5-3.5-2.5 0-4.5 1.5-4.5 3.5z" strokeLinejoin="round" />
        <path d="M3 21h18" strokeLinecap="round" />
      </svg>
    ),
    sports: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="13" cy="4.5" r="2" />
        <path d="M13 8l-3 5 2 3-1 4M13 8l4 2 3 1M10 13l-4 2M13 8l-2-1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    bbq: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M4 11a8 8 0 0016 0H4zM7 11v8M17 11v8M9 4c0 1.5-1 2-1 3M12 3c0 1.5-1 2-1 3M15 4c0 1.5-1 2-1 3" strokeLinecap="round" />
      </svg>
    ),
    play: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="12" cy="5" r="2.2" />
        <path d="M12 8v5M12 13l-3.5 7M12 13l3.5 7M7 10.5L12 9l5 1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    security: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M12 3l8 3.5v5c0 5-3.5 9-8 10.5-4.5-1.5-8-5.5-8-10.5v-5L12 3z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    parking: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M9 16V8h4a2.5 2.5 0 010 5H9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    elevator: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 10l2-2 2 2M12 14l-2 2-2-2M15 7v10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    retail: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M4 9l1-4h14l1 4M4 9v11h16V9M4 9h16M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    school: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M3 10l9-5 9 5-9 5-9-5z" strokeLinejoin="round" />
        <path d="M6 12.5V17l6 3 6-3v-4.5M9 20v-6M15 20v-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    restaurant: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2" strokeLinecap="round" />
      </svg>
    ),
    mall: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M4 9l1-4h14l1 4M4 9v11h16V9M4 9h16M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    trails: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M4 19c4-1 3-5 7-6s3-5 7-6M18 5l2 1-1 2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="6" cy="18" r="1.6" />
        <circle cx="12" cy="13" r="1.6" />
      </svg>
    ),
    nursery: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
        <rect x="9" y="5" width="6" height="6" rx="1" />
      </svg>
    ),
    hospital: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M12 8.5v7M8.5 12h7" strokeLinecap="round" />
      </svg>
    ),
    mosque: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M3 20h18M5 20v-6a7 7 0 0114 0v6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 7V4M10 4h4" strokeLinecap="round" />
        <path d="M18.5 13V7M17.5 7h2" strokeLinecap="round" />
      </svg>
    ),
    hotel: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <rect x="5" y="4" width="14" height="16" rx="1" />
        <path d="M9 8h2M13 8h2M9 12h2M13 12h2M9 16h6" strokeLinecap="round" />
      </svg>
    ),
    cultural: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M4 9l8-5 8 5M4 9v11M20 9v11M3 20h18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 12v5M12 12v5M16 12v5" strokeLinecap="round" />
      </svg>
    ),
    parks: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="12" cy="8" r="4.5" />
        <path d="M12 12.5V20M12 16l-3.5 2M12 16l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    eiffel: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M12 3L7.5 20M12 3l4.5 17M7.5 20h9M9.5 14h5M10.6 9h2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    green: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z" strokeLinejoin="round" />
        <path d="M5 19C9 15 12.5 11.5 16 8" strokeLinecap="round" />
      </svg>
    ),
    spa: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M12 4c2.5 3 4 6 4 9a4 4 0 01-8 0c0-3 1.5-6 4-9z" strokeLinejoin="round" />
        <path d="M8 12.5C5.5 12 3.5 13 3 15c2.5 1.5 5 1.5 7 .5M16 12.5c2.5-.5 4.5.5 5 2.5-2.5 1.5-5 1.5-7 .5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 20h14" strokeLinecap="round" />
      </svg>
    ),
    lounge: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M4 13v-2a3 3 0 013-3h10a3 3 0 013 3v2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 13h18v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4zM6 18v2M18 18v2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    basketball: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5v17M6.2 6.2c3 3 3 8.6 0 11.6M17.8 6.2c-3 3-3 8.6 0 11.6" strokeLinecap="round" />
      </svg>
    ),
    football: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="M12 5v14M3 9h3v6H3M21 9h-3v6h3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2.3" />
      </svg>
    ),
    cycling: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="6.5" cy="16.5" r="3" />
        <circle cx="17.5" cy="16.5" r="3" />
        <path d="M6.5 16.5l4-7h4.5l2.5 7M10.5 9.5l2.5 7M14 6.5h2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    business: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
        <path d="M9 7.5V5.5a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 5.5v2M3.5 12.5h17" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  };
  return paths[kind] ?? null;
}
