import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";

const TWO_BED_ALTURA_FAQS = [
  {
    q: "1. What is Altura at Waada?",
    a: "A 35-storey off-plan apartment tower in Waada, Dubai South, offering Studio to 2-bedroom apartments.",
  },
  {
    q: "2. Where is Altura at Waada located?",
    a: "In Waada by Bahria Town, Dubai South, near Al Maktoum International Airport.",
  },
  {
    q: "3. What is the size of the 2-bedroom apartment in Altura?",
    a: "1,130-1,277 sq ft, with a master en-suite and a secondary bedroom.",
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
    q: "6. What is the price of a 2-bedroom apartment in Altura at Waada?",
    a: "Pricing is provided on request (Ask For Price) and varies by floor, view and release, so confirm the exact unit price in writing with the BT Properties sales team before booking.",
  },
  {
    q: "7. Is the 2-bedroom apartment furnished or unfurnished?",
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

const TWO_BED_ALTURA_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "2BR Apartment for Sale",
  h1: "2 Bedroom Apartment for Sale in Altura at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q1 2029 · Payment plan 10/60/30",
  priceText: "Ask For Price",
  priceSubline: "2 Bedrooms · 1,130-1,277 sq ft · Off-Plan | Initial Sale",
  heroAlt: "2 Bedroom Apartment for Sale in Altura at Waada, Dubai South",
  gallery: [
    { img: "/BT/Altura/original (9).webp", alt: "2 Bedroom Apartment Interior Finishes — Altura at Waada" },
    { img: "/BT/Altura/original (11).webp", alt: "2 Bedroom Master Suite — Altura at Waada" },
    { img: "/BT/Altura/original (3).webp", alt: "2 Bedroom Living & Dining Space — Altura at Waada" },
    { img: "/BT/Altura/original.webp", alt: "Altura Pool Deck & Residence View — Waada, Dubai South" },
    { img: "/BT/Altura/original (1).webp", alt: "Altura Tower View — Waada, Dubai South" },
    { img: "/BT/Altura/original (10).webp", alt: "Altura Amenities & Lounge — Waada, Dubai South" },
  ],
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "2" },
    { icon: "bath", label: "Bathrooms", value: "2 (master en-suite + secondary bedroom)" },
    { icon: "size", label: "Size", value: "1,130-1,277 sq ft" },
    { icon: "furnishing", label: "Furnishing", value: "Unfurnished" },
    { icon: "handover", label: "Hand Over", value: "Q1 2029" },
    { icon: "location", label: "Location", value: "Altura at Waada · Dubai South" },
  ],
  descEyebrow: "Altura at Waada · Dubai South",
  descHeading: "2 Bedroom Apartment for Sale in Altura at Waada, Dubai South",
  descParagraphs: [
    "2 Bedroom Apartment for Sale in Altura at Waada, Dubai South is a 2 bedroom and 2 bathroom apartment, sized 1,130-1,277 sq ft, in Altura at Waada, a 35-storey off-plan tower in Waada, Dubai South, by BT Properties. Handover is planned for Q1 2029, with only 10% down payment on booking. The price is available on request, because it depends on the floor, the view, the layout and the release. The building provides concierge service, 24/7 security and smart parking, for a safe and comfortable family home.",
    "The interior is unfurnished, so you can choose your own finishes and furniture. The layout is practical and spacious: a master bedroom with its own en-suite bathroom, a second bedroom, a second bathroom, a well-proportioned kitchen, a balcony and open living space for the lounge and dining area. Two bathrooms make daily life easier, as two people can get ready at the same time. The second bedroom works well as a child's room, a guest room or a home office. This apartment is ideal for a small family, or a couple who need an extra room for guests, work or a child.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use an adult infinity pool and Jacuzzi, a children's pool and play zone, a rooftop terrace, a fitness centre, an outdoor gym and yoga studio, landscaped gardens and walking trails, a games court, a residents' lounge and BBQ areas, high-speed elevators and podium-level retail. The wider Waada community is planned on more than 1.3 million sq m, with an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel, parks and linear parks, walking and cycling paths, sports courts and over 150,000 sq m of green space, so schools, healthcare, retail and green space are inside the community.",
    "Altura is in Dubai South, the 145 sq km city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi, with easy access to Sheikh Mohammed Bin Zayed Road and Emirates Road. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% on handover, with a 4% government fee payable separately. This is a freehold apartment with flexible ownership terms. The 2-bedroom layouts run from 1,130 to 1,277 sq ft, a difference of 147 sq ft, so please request and compare the detailed floor plan for your exact unit before you decide. Please confirm the exact price of your unit in writing with the BT Properties sales team before booking.",
  ],
  amenitiesIntro:
    "Residents of the 2-bedroom apartment have access to the full amenity set of Altura at Waada:",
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
    "Find answers to key questions regarding the Altura 2-bedroom apartment specifications, pricing on request, payment milestones, ownership eligibility, and handover timelines.",
  faqs: TWO_BED_ALTURA_FAQS,
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the price of your exact 2-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "2 Bedroom Apartment in Altura Listing Alerts",
  alertFormName: "2 Bedroom in Altura Alerts Modal",
};

export default function TwoBedroomApartmentForSaleInAlturaPage() {
  return <PropertyListingClient config={TWO_BED_ALTURA_CONFIG} />;
}

