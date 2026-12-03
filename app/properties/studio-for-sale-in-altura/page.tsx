import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";

const STUDIO_ALTURA_FAQS = [
  {
    q: "1. What is Altura at Waada?",
    a: "A 35-storey off-plan apartment tower in Waada, Dubai South, offering Studio to 2-bedroom apartments.",
  },
  {
    q: "2. Where is Altura at Waada located?",
    a: "In Waada by Bahria Town, Dubai South, near Al Maktoum International Airport.",
  },
  {
    q: "3. What is the size of the studio apartment in Altura?",
    a: "400-442 sq ft, open-plan with a kitchenette.",
  },
  {
    q: "4. When is the handover date for Altura at Waada?",
    a: "Handover is planned for Q1 2029.",
  },
  {
    q: "5. What is the payment plan for Altura at Waada?",
    a: "10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm the exact schedule in writing with BT Properties.",
  },
  {
    q: "6. What is the price of a studio apartment in Altura at Waada?",
    a: "Studios are sold out. The launch price was AED 460,000. Prices for available 1-bedroom and 2-bedroom apartments are provided on request.",
  },
  {
    q: "7. Is the studio apartment furnished or unfurnished?",
    a: "Unfurnished, so buyers can choose their own finishes and furniture.",
  },
  {
    q: "8. What amenities are available in Altura at Waada?",
    a: "Adult infinity pool and Jacuzzi, children's pool and play zone, rooftop terrace, fitness centre, outdoor gym and yoga studio, landscaped gardens and walking trails, games court, residents' lounge and BBQ areas, children's play zone, concierge and 24/7 security, smart parking, high-speed elevators, and podium-level retail.",
  },
  {
    q: "9. Is Altura at Waada freehold, and who is the developer?",
    a: "Yes, it is freehold. The developer is BT Properties.",
  },
  {
    q: "10. How far is Altura at Waada from key locations?",
    a: "Al Maktoum International Airport around 10 minutes, Expo City Dubai around 15 minutes, Dubai Marina around 25 minutes, Palm Jumeirah around 30 minutes, and Downtown Dubai around 35 minutes.",
  },
];

const STUDIO_ALTURA_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "Studio for Sale",
  h1: "Studio Apartment for Sale in Altura at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q1 2029 · Payment plan 10/60/30",
  priceText: "Sold Out",
  priceNote: "Launch price was AED 460,000",
  priceSubline: "Studio · 400-442 sq ft · Off-Plan | Initial Sale",
  heroAlt: "Studio Apartment for Sale in Altura at Waada, Dubai South",
  gallery: [
    { img: "/BT/Altura/original (3).webp", alt: "Studio Apartment Living & Dining — Altura at Waada" },
    { img: "/BT/Altura/original (9).webp", alt: "Studio Apartment Interior Finishes — Altura at Waada" },
    { img: "/BT/Altura/original (1).webp", alt: "Altura Tower View — Waada, Dubai South" },
    { img: "/BT/Altura/original.webp", alt: "Altura Exterior & Pool Deck — Waada, Dubai South" },
    { img: "/BT/Altura/original (10).webp", alt: "Altura Amenities & Lounge — Waada, Dubai South" },
    { img: "/BT/Altura/original (11).webp", alt: "Altura Apartment Suite — Waada, Dubai South" },
  ],
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "Studio" },
    { icon: "bath", label: "Bathrooms", value: "1" },
    { icon: "size", label: "Size", value: "400-442 sq ft" },
    { icon: "furnishing", label: "Furnishing", value: "Unfurnished" },
    { icon: "handover", label: "Hand Over", value: "Q1 2029" },
    { icon: "location", label: "Location", value: "Altura at Waada · Dubai South" },
  ],
  descEyebrow: "Altura at Waada · Dubai South",
  descHeading: "Studio Apartment for Sale in Altura at Waada, Dubai South",
  descParagraphs: [
    "Studio Apartment for Sale in Altura at Waada, Dubai South is a studio apartment with 1 bathroom, sized 400-442 sq ft, in Altura at Waada, a 35-storey off-plan tower in Waada, Dubai South, by BT Properties. Handover is planned for Q1 2029, with only 10% down payment on booking. Studios in Altura are sold out. The launch price was AED 460,000, shown only as the launch price, not as a price you can book today. The building provides concierge service, 24/7 security and smart parking, for a safe and comfortable home.",
    "The interior is unfurnished, so you can choose your own finishes and furniture. The layout is simple and practical: one open living and sleeping area, an equipped kitchenette and a bathroom with modern fittings. There is no separate bedroom, so the full space stays open and easy to manage. This studio is ideal for a single professional, a couple, or a first-time buyer who wants a small, modern home in a master-planned community. If you need a separate bedroom, please see the 1-bedroom and 2-bedroom apartments in Altura.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use an adult infinity pool and Jacuzzi, a children's pool and play zone, a rooftop terrace, a fitness centre, an outdoor gym and yoga studio, landscaped gardens and walking trails, a games court, a residents' lounge and BBQ areas, high-speed elevators and podium-level retail. The wider Waada community is planned on more than 1.3 million sq m, with an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel, parks and linear parks, walking and cycling paths, sports courts and over 150,000 sq m of green space, so daily needs are inside the community.",
    "Altura is in Dubai South, the 145 sq km city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi, with easy access to Sheikh Mohammed Bin Zayed Road and Emirates Road. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% on handover, with a 4% government fee payable separately. This is a freehold apartment with flexible ownership terms. Studio layouts run from 400 to 442 sq ft, so please request the detailed floor plan for the exact layout before you decide. If a studio is released again, or a resale unit is offered to you, please confirm its availability and exact price in writing with the BT Properties sales team before you pay anything.",
  ],
  amenitiesIntro:
    "Residents of the studio apartment have access to the full amenity set of Altura at Waada:",
  amenitiesNote:
    "The amenity level also includes an adult infinity pool with Jacuzzi, a residents' lounge and podium-level retail, as listed in the questions below.",
  nearbyPlaces: {
    intro:
      "Altura at Waada is in Dubai South. These key places are easy to reach by car. Times are driving times in normal traffic:",
    items: [
      { place: "Al Maktoum International Airport", time: "around 10 minutes" },
      { place: "Expo City Dubai", time: "around 15 minutes" },
      { place: "Dubai Marina", time: "around 25 minutes" },
      { place: "Palm Jumeirah", time: "around 30 minutes" },
      { place: "Downtown Dubai", time: "around 35 minutes" },
    ],
  },
  faqIntro:
    "Find answers to key questions regarding the Altura studio apartment specifications, launch price, payment milestones, ownership eligibility, and handover timelines.",
  faqs: STUDIO_ALTURA_FAQS,
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the detailed studio floor plan and to ask about available 1-bedroom and 2-bedroom apartments in Altura.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "Studio Apartment in Altura Listing Alerts",
  alertFormName: "Studio in Altura Alerts Modal",
};

export default function StudioForSaleInAlturaPage() {
  return <PropertyListingClient config={STUDIO_ALTURA_CONFIG} />;
}

