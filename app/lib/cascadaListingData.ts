import type { PropertyListingConfig } from "../components/PropertyListingClient";

export const CASCADA_AMENITIES: NonNullable<PropertyListingConfig["amenities"]> = [
  { name: "Leisure pool and kids' pool", icon: "pool" },
  { name: "Outdoor lounge and cabanas", icon: "lounge" },
  { name: "Landscaped walkways and recreational lawns", icon: "gardens" },
  { name: "State-of-the-art fitness center", icon: "fitness" },
  { name: "Yoga and meditation areas", icon: "yoga" },
  { name: "Children's play zones", icon: "play" },
  { name: "Multi-purpose community room", icon: "cultural" },
  { name: "BBQ and picnic areas", icon: "bbq" },
  { name: "24/7 security and concierge services", icon: "security" },
  { name: "Smart parking", icon: "parking" },
  { name: "Retail outlets and community cafes", icon: "retail" },
];

export const CASCADA_NEARBY_PLACES: NonNullable<PropertyListingConfig["nearbyPlaces"]> = {
  intro:
    "Cascada at Waada is in Dubai South. These key places are easy to reach by car. Times are driving times in normal traffic:",
  items: [
    { place: "Al Maktoum International Airport", time: "around 10 minutes" },
    { place: "Dubai Marina", time: "around 25 minutes" },
    { place: "Palm Jumeirah", time: "around 30 minutes" },
    { place: "Downtown Dubai", time: "around 35 minutes" },
    { place: "Dubai International Airport", time: "around 45 minutes" },
  ],
};

const CASCADA_IMAGES: { img: string; altSuffix: string }[] = [
  { img: "/BT/Cascada/original (1).webp", altSuffix: "Living & Dining Space — Cascada at Waada" },
  { img: "/BT/Cascada/original (5).webp", altSuffix: "Bedroom Suite & Interior Finishes — Cascada at Waada" },
  { img: "/BT/Cascada/original (13).webp", altSuffix: "16-Floor Cascading Tower Facade — Cascada at Waada" },
  { img: "/BT/Cascada/original (2).webp", altSuffix: "Terraced Towers & Pool Courtyard — Cascada at Waada" },
  { img: "/BT/Cascada/original (3).webp", altSuffix: "Outdoor Lounge & Landscaped Lawns — Cascada at Waada" },
  { img: "/BT/Cascada/original (4).webp", altSuffix: "Resort Pool & Podium Amenities — Cascada at Waada" },
  { img: "/BT/Cascada/original.webp", altSuffix: "Aerial Master Community View — Cascada at Waada" },
];

/** Returns Cascada gallery images ordered with the selected lead image first. */
export function buildCascadaGallery(unitLabel: string, leadImg: string): { img: string; alt: string }[] {
  const ordered = [
    ...CASCADA_IMAGES.filter((item) => item.img === leadImg),
    ...CASCADA_IMAGES.filter((item) => item.img !== leadImg),
  ];
  return ordered.map((item) => ({
    img: item.img,
    alt: `${unitLabel} ${item.altSuffix}`,
  }));
}

/** Builds the 10 FAQs for a Cascada Phase 1 unit listing page. */
export function buildCascadaFaqs(unitFaqs: {
  faq3: { q: string; a: string };
  faq6: { q: string; a: string };
}): { q: string; a: string }[] {
  return [
    {
      q: "1. What is Cascada at Waada?",
      a: "Cascada at Waada is an off-plan apartment project in Waada, Dubai South, offering 1-bedroom, 2-bedroom and 3-bedroom apartments in a 16-floor mid-rise tower with cascading architecture.",
    },
    {
      q: "2. Where is Cascada at Waada located?",
      a: "In Waada, Dubai South, inside the Waada master community, just past the main community gate, near Al Maktoum International Airport.",
    },
    unitFaqs.faq3,
    {
      q: "4. When is the handover date for Cascada at Waada?",
      a: "Handover is planned for Q4 2028. The project page gives expected completion as 31 October 2028.",
    },
    {
      q: "5. What is the payment plan for Cascada at Waada?",
      a: "10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm the exact schedule in writing with BT Properties.",
    },
    unitFaqs.faq6,
    {
      q: "7. What types of apartments are available at Cascada at Waada?",
      a: "1-bedroom, 2-bedroom and 3-bedroom apartments, sized from 760 to 2,812 sq ft in total across the project.",
    },
    {
      q: "8. What amenities are available in Cascada at Waada?",
      a: "Leisure pool and kids' pool, outdoor lounge and cabanas, landscaped walkways and recreational lawns, state-of-the-art fitness center, yoga and meditation areas, children's play zones, multi-purpose community room, BBQ and picnic areas, 24/7 security and concierge services, smart parking, and retail outlets and community cafes.",
    },
    {
      q: "9. Who is the developer of Cascada at Waada?",
      a: "Cascada is by BT Properties. The project is freehold, so local and international buyers can own their units outright.",
    },
    {
      q: "10. How far is Cascada at Waada from key locations?",
      a: "Al Maktoum International Airport around 10 minutes, Dubai Marina around 25 minutes, Palm Jumeirah around 30 minutes, Downtown Dubai around 35 minutes, and Dubai International Airport around 45 minutes.",
    },
  ];
}

export const CASCADA_2_AMENITIES: NonNullable<PropertyListingConfig["amenities"]> = [
  { name: "Swimming pool and infinity pool", icon: "pool" },
  { name: "Kids' pool and kids' play area", icon: "water-play" },
  { name: "Gymnasium and fitness center", icon: "fitness" },
  { name: "Spa and sauna", icon: "spa" },
  { name: "Yoga court", icon: "yoga" },
  { name: "Sports court", icon: "sports" },
  { name: "Jogging and cycling trails", icon: "trails" },
  { name: "Landscaped garden and parks", icon: "gardens" },
  { name: "Multi-purpose lounge and club house", icon: "lounge" },
  { name: "Supermarket and retail outlets", icon: "retail" },
  { name: "Restaurants and dining outlets", icon: "restaurant" },
  { name: "Health care center", icon: "hospital" },
  { name: "Indoor parking", icon: "parking" },
  { name: "24/7 security and power backup", icon: "security" },
];

export const CASCADA_2_NEARBY_PLACES: NonNullable<PropertyListingConfig["nearbyPlaces"]> = {
  intro:
    "Cascada 2 at Waada is in Dubai South. These key places are easy to reach by car. Times are driving times in normal traffic:",
  items: [
    { place: "Al Maktoum International Airport", time: "around 10 minutes" },
    { place: "Expo City Dubai", time: "around 15 minutes" },
    { place: "Dubai Marina", time: "around 25 minutes" },
    { place: "Palm Jumeirah", time: "around 30 minutes" },
    { place: "Downtown Dubai", time: "around 35 minutes" },
  ],
};

const CASCADA_2_IMAGES: { img: string; altSuffix: string }[] = [
  { img: "/images/orig-cascada-exterior-2.jpg", altSuffix: "Tower Facade & Residences — Cascada 2 at Waada" },
  { img: "/images/orig-cascada-lobby-1.jpg", altSuffix: "Reception Lobby & Lounge — Cascada 2 at Waada" },
  { img: "/images/orig-cascada-dining.jpg", altSuffix: "Dining & Living Area — Cascada 2 at Waada" },
  { img: "/images/orig-cascada-kitchen.jpg", altSuffix: "Fitted Kitchen & Finishes — Cascada 2 at Waada" },
  { img: "/images/orig-cascada-living.jpg", altSuffix: "Spacious Living Room — Cascada 2 at Waada" },
  { img: "/images/orig-cascada-exterior-1.jpg", altSuffix: "Entrance Driveway & Facade — Cascada 2 at Waada" },
];

/** Returns Cascada 2 gallery images ordered with the selected lead image first. */
export function buildCascada2Gallery(unitLabel: string, leadImg: string): { img: string; alt: string }[] {
  const ordered = [
    ...CASCADA_2_IMAGES.filter((item) => item.img === leadImg),
    ...CASCADA_2_IMAGES.filter((item) => item.img !== leadImg),
  ];
  return ordered.map((item) => ({
    img: item.img,
    alt: `${unitLabel} ${item.altSuffix}`,
  }));
}

/** Builds the 10 FAQs for a Cascada 2 unit listing page. */
export function buildCascada2Faqs(unitFaqs: {
  faq3: { q: string; a: string };
  faq6: { q: string; a: string };
}): { q: string; a: string }[] {
  return [
    {
      q: "1. What is Cascada 2 at Waada?",
      a: "Cascada 2 at Waada is the second phase of the Cascada apartment development in Waada, Dubai South, offering 1-bedroom, 2-bedroom and 3-bedroom off-plan apartments with a post-handover payment plan.",
    },
    {
      q: "2. Where is Cascada 2 at Waada located?",
      a: "In Waada, Dubai South, inside the Waada master community, beside green parklands and near the retail strip at the community entrance, close to Al Maktoum International Airport.",
    },
    unitFaqs.faq3,
    {
      q: "4. When is the handover date for Cascada 2 at Waada?",
      a: "Handover is planned for March 2029, followed by the 24-month post-handover instalment period.",
    },
    {
      q: "5. What is the payment plan for Cascada 2 at Waada?",
      a: "10% on booking, 60% during construction and 30% post-handover over 24 months. A 4% government fee applies separately. Confirm the exact schedule in writing with BT Properties.",
    },
    unitFaqs.faq6,
    {
      q: "7. What types of apartments are available at Cascada 2 at Waada?",
      a: "1-bedroom, 2-bedroom and 3-bedroom apartments, sized from 760 to 2,812 sq ft in total across the project.",
    },
    {
      q: "8. What amenities are available in Cascada 2 at Waada?",
      a: "Swimming pool and infinity pool, kids' pool and kids' play area, gymnasium and fitness center, spa and sauna, yoga court, sports court, jogging and cycling trails, landscaped garden and parks, multi-purpose lounge and club house, supermarket and retail outlets, restaurants and dining outlets, health care center, indoor parking, and 24/7 security and power backup.",
    },
    {
      q: "9. Who is the developer of Cascada 2 at Waada?",
      a: "Cascada 2 is by BT Properties. The project is freehold, so local and international buyers can own their units outright.",
    },
    {
      q: "10. How far is Cascada 2 at Waada from key locations?",
      a: "Al Maktoum International Airport around 10 minutes, Expo City Dubai around 15 minutes, Dubai Marina around 25 minutes, Palm Jumeirah around 30 minutes, and Downtown Dubai around 35 minutes.",
    },
  ];
}

