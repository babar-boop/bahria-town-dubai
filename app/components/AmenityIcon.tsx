/* Shared amenities data + line icons, used by the home page and the
   Community page so the Amenities & Facilities tiles stay identical.
   The 12 tiles are Waada's real master-community amenities, verified
   18 Nov 2026 from BT Properties' own site waada.btproperties.ae
   ("A COMPLETE 15-MINUTE CITY" section) — not the Figma's generic list. */

export const AMENITIES = [
  { name: "International School", icon: "school" },
  { name: "Nursery & Kindergartens", icon: "nursery" },
  { name: "Hospital", icon: "hospital" },
  { name: "Community Mosque", icon: "mosque" },
  { name: "Retail Centres", icon: "mall" },
  { name: "5-Star Hotel", icon: "hotel" },
  { name: "Cultural Centre", icon: "cultural" },
  { name: "Parks & Linear Parks", icon: "parks" },
  { name: "Walking & Cycling Paths", icon: "trails" },
  { name: "Sports Courts", icon: "sports" },
  { name: "Eiffel Tower & Fountain", icon: "eiffel" },
  { name: "150,000+ m² Green Space", icon: "green" },
];

export default function AmenityIcon({ kind }: { kind: string }) {
  const common = "w-9 h-9 text-gold-dark";
  const paths: Record<string, React.ReactNode> = {
    play: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="12" cy="5" r="2.2" />
        <path d="M12 8v5M12 13l-3.5 7M12 13l3.5 7M7 10.5L12 9l5 1.5" strokeLinecap="round" strokeLinejoin="round" />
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
    sports: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <circle cx="13" cy="4.5" r="2" />
        <path d="M13 8l-3 5 2 3-1 4M13 8l4 2 3 1M10 13l-4 2M13 8l-2-1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    fitness: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" strokeLinecap="round" />
      </svg>
    ),
    parking: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={common}>
        <path d="M5 17a3 3 0 103-3M19 17a3 3 0 10-3-3M8 14h8l2-4H6l2 4z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 17v2M19 17v2" strokeLinecap="round" />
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
  };
  return paths[kind] ?? null;
}
