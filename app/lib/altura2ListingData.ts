import type { PropertyListingConfig } from "../components/PropertyListingClient";

export const ALTURA_2_AMENITIES: NonNullable<PropertyListingConfig["amenities"]> = [
  { name: "Swimming pool and infinity pool", icon: "pool" },
  { name: "Kids' pool and kids' play area", icon: "water-play" },
  { name: "Gymnasium and fitness center", icon: "fitness" },
  { name: "Spa and sauna", icon: "spa" },
  { name: "Yoga court", icon: "yoga" },
  { name: "Sports court", icon: "sports" },
  { name: "Jogging and cycling trails", icon: "trails" },
  { name: "Landscaped garden", icon: "gardens" },
  { name: "Multi-purpose lounge and club house", icon: "lounge" },
  { name: "Supermarket and retail outlets", icon: "retail" },
  { name: "Restaurants and dining outlets", icon: "restaurant" },
  { name: "Health care center", icon: "hospital" },
  { name: "Indoor parking", icon: "parking" },
  { name: "24/7 security and power backup", icon: "security" },
];

export const ALTURA_2_NEARBY_PLACES: NonNullable<PropertyListingConfig["nearbyPlaces"]> = {
  intro:
    "Altura 2 at Waada is in Dubai South. These key places are easy to reach by car. Times are driving times in normal traffic:",
  items: [
    { place: "Al Maktoum International Airport", time: "around 7 minutes" },
    { place: "Expo City Dubai", time: "around 10 minutes" },
    { place: "Dubai Marina", time: "around 25-30 minutes" },
    { place: "Palm Jumeirah", time: "around 30-35 minutes" },
    { place: "Downtown Dubai", time: "around 35-40 minutes" },
  ],
};

const ALTURA_2_IMAGES: { img: string; altSuffix: string }[] = [
  { img: "/BT/altura 2/original (12).webp", altSuffix: "Tower Facade & Residences — Altura 2 at Waada" },
  { img: "/BT/altura 2/original (3).webp", altSuffix: "Living & Window View — Altura 2 at Waada" },
  { img: "/BT/altura 2/original (1).webp", altSuffix: "Pool Deck & Architecture — Altura 2 at Waada" },
  { img: "/BT/altura 2/original (2).webp", altSuffix: "Landscaped Podium & Greens — Altura 2 at Waada" },
  { img: "/BT/altura 2/original.webp", altSuffix: "Master Community View — Altura 2 at Waada, Dubai South" },
];

/** Returns Altura 2 gallery images ordered with the selected lead image first. */
export function buildAltura2Gallery(unitLabel: string, leadImg: string): { img: string; alt: string }[] {
  const ordered = [
    ...ALTURA_2_IMAGES.filter((item) => item.img === leadImg),
    ...ALTURA_2_IMAGES.filter((item) => item.img !== leadImg),
  ];
  return ordered.map((item) => ({
    img: item.img,
    alt: `${unitLabel} ${item.altSuffix}`,
  }));
}

/** Builds the 10 FAQs for an Altura 2 unit listing page, injecting unit-specific #3 and #6. */
export function buildAltura2Faqs(unitFaqs: {
  faq3: { q: string; a: string };
  faq6: { q: string; a: string };
}): { q: string; a: string }[] {
  return [
    {
      q: "1. What is Altura 2 at Waada?",
      a: "Altura 2 at Waada is the second phase of the Altura development, an off-plan apartment project in Waada, Dubai South, offering studio, 1-bedroom and 2-bedroom apartments.",
    },
    {
      q: "2. Where is Altura 2 at Waada located?",
      a: "In Waada, Dubai South, in the Waada by Bahria Town master community, near Al Maktoum International Airport.",
    },
    unitFaqs.faq3,
    {
      q: "4. When is the handover date for Altura 2 at Waada?",
      a: "Handover is planned for Q1 2029.",
    },
    {
      q: "5. What is the payment plan for Altura 2 at Waada?",
      a: "10% on booking, 60% during construction and 30% post-handover over 24 months. A 4% government fee applies separately. Confirm the exact schedule in writing with BT Properties.",
    },
    unitFaqs.faq6,
    {
      q: "7. What types of apartments are available at Altura 2 at Waada?",
      a: "Studio, 1-bedroom and 2-bedroom apartments. The studio is sold out; the 1-bedroom and 2-bedroom apartments are available on request.",
    },
    {
      q: "8. What amenities are available in Altura 2 at Waada?",
      a: "Swimming pool and infinity pool, kids' pool and kids' play area, gymnasium and fitness center, spa and sauna, yoga court, sports court, jogging and cycling trails, landscaped garden, multi-purpose lounge and club house, supermarket and retail outlets, restaurants and dining outlets, health care center, indoor parking, and 24/7 security and power backup.",
    },
    {
      q: "9. Who is the developer of Altura 2 at Waada?",
      a: "Altura 2 is by BT Properties. The project page also names BT Holdings as the developer, so confirm the contracting developer name in writing before booking.",
    },
    {
      q: "10. How far is Altura 2 at Waada from key locations?",
      a: "Al Maktoum International Airport around 7 minutes, Expo City Dubai around 10 minutes, Dubai Marina around 25-30 minutes, Palm Jumeirah around 30-35 minutes, and Downtown Dubai around 35-40 minutes.",
    },
  ];
}

