/* Shared site data — used by the home page, the About page and the
   lead form, so prices, projects and FAQs stay identical everywhere. */

/* All Waada / Bahria Town Dubai projects, checked 18 Nov 2026 against the
   official BT Properties site (waada.btproperties.ae), Bayut, Property
   Finder and broker listings. `cards` maps each project to its residences
   in PRICE_CARDS on the home page. Handovers are anticipated dates. */
export const PROJECTS = [
  {
    key: "dubai-south-community",
    name: "Dubai South — Community",
    desc: "145 sq km Master-Planned City · Dubai South",
    type: "Master Community",
    from: "From AED 460,000",
    handover: "Q4 2028",
    cards: [0, 1, 2, 3, 4, 5, 6, 7],
  },
  {
    key: "waada-project",
    name: "Waada",
    desc: "Master Community · Apartments, Townhouses & Villas",
    type: "Master Community",
    from: "From AED 500,000",
    handover: "Q4 2028",
    cards: [0, 1, 2, 3, 4, 5, 6, 7],
  },
  {
    key: "altura",
    name: "Altura",
    desc: "Signature Residential Towers · G+35 · Studio, 1 & 2 BR",
    type: "Apartments",
    from: "From AED 460,000",
    handover: "Q1 2029",
    cards: [0, 1, 2],
  },
  {
    key: "altura-2",
    name: "Altura 2",
    desc: "Second Phase Residential Tower · Studio, 1 & 2 BR",
    type: "Apartments",
    from: "From AED 899,000",
    handover: "Q1 2029",
    cards: [0, 1, 2],
  },
  {
    key: "cascada",
    name: "Cascada",
    desc: "Terraced Sky Residences · G+16 · 1, 2 & 3 BR",
    type: "Apartments",
    from: "From AED 872,000",
    handover: "Q4 2028",
    cards: [1, 2, 3],
  },
  {
    key: "cascada-2",
    name: "Cascada 2",
    desc: "Second Phase Residences · 1, 2 & 3 BR",
    type: "Apartments",
    from: "From AED 872,000",
    handover: "Q4 2028",
    cards: [1, 2, 3],
  },
  {
    key: "rayhan",
    name: "Rayhan 1",
    desc: "Townhome District · 3 & 4 BR townhouses",
    type: "Townhouses",
    from: "From AED 2,700,000",
    handover: "Q4 2028",
    cards: [4, 5],
  },
  {
    key: "raima",
    name: "Raima",
    desc: "4 Bedroom Semi-Detached Villas",
    type: "Villas",
    from: "From AED 3,900,000",
    handover: "Q4 2028",
    cards: [6],
  },
  {
    key: "raiha",
    name: "Raiha",
    desc: "4 & 6 Bedroom Standalone & Semi-Detached Villas",
    type: "Villas",
    from: "From AED 3,900,000",
    handover: "Q4 2028",
    cards: [6, 7],
  },
  {
    key: "phase2",
    name: "Waada Phase 2",
    desc: "Coming soon — prices announcing soon",
    type: "Coming Soon",
    from: "Announcing soon",
    handover: "—",
    cards: [0, 1, 2, 3, 4, 5, 6, 7],
  },
];

export const FAQS = [
  {
    q: "What is Bahria Town Dubai?",
    a: "Bahria Town Dubai is a luxury master-planned community developed by BT Holdings in Dubai South, marking the international expansion of Bahria Town, one of Asia's largest private real estate developers.",
  },
  {
    q: "Who is the developer behind Bahria Town Dubai?",
    a: "The project is developed by BT Properties, a subsidiary of Bahria Town, under the leadership of Malik Riaz Hussain, the founder and chairman of Bahria Town.",
  },
  {
    q: "Where is Bahria Town Dubai located?",
    a: "It is located in Dubai South (Dubai World Central), close to Al Maktoum International Airport, a site expected to become one of the world's largest airports over the next decade.",
  },
  {
    q: "What types of properties are available in Bahria Town Dubai?",
    a: "The development offers a mix of villas, townhouses, and apartments, along with supporting infrastructure like schools, colleges, parks, community halls, and hospitals.",
  },
  {
    q: "What amenities does Bahria Town Dubai offer?",
    a: "Residents can expect landscaped parks, international schools, healthcare centers, shopping malls, sports facilities, mosques, cultural spaces, and community social hubs.",
  },
  {
    q: "Is Bahria Town Dubai a good investment opportunity?",
    a: "It is positioned as a strong investment option thanks to its prime Dubai South location, luxury amenities, and modern features like smart home technology and energy-efficient design.",
  },
  {
    q: "Does Bahria Town Dubai have government or authority backing?",
    a: "Yes, the project has been endorsed by Dubai South's leadership and was launched following an agreement (MOU) with Dubai South authorities.",
  },
  {
    q: "Does Bahria Town Dubai offer flexible payment plans?",
    a: "Yes, flexible payment plans are available with a small booking amount and installments spread across the construction timeline, suitable for both first-time buyers and investors.",
  },
  {
    q: "What connectivity does Bahria Town Dubai offer to the rest of the city?",
    a: "The community offers seamless access to major highways, business districts, and popular landmarks, with its Dubai South location placing it near key transport and aviation infrastructure.",
  },
  {
    q: "Why is Dubai South considered a strategic location for this project?",
    a: "Dubai South is a fast-growing master-planned district with residential, business, and retail zones, plus proximity to Al Maktoum International Airport, making it a key growth corridor in Dubai's long-term development plan.",
  },
];

/* Real Waada by BT Properties listings, checked 18 Nov 2026 against
   waadabybtproperties.com, Bayut, Property Finder and Primo Capital.
   Starting prices in AED; handover Q4 2028. Verify with BT Properties
   before publishing a price change — figures move with each launch.
   Images are the developer's own official renders: apartment interiors
   and tower exteriors from waada.btproperties.ae, townhouse and villa
   renders from waadabybtproperties.com (Rayhan / Raima / Raiha).
   `type` is the Community page's Projects-for-Sale filter group. */
export function getCardPriceLabel(label?: string): "Sold Out" | "Ask For Price" {
  return label && /^\s*studio\b/i.test(label) ? "Sold Out" : "Ask For Price";
}

export const PRICE_CARDS = [
  { img: "/images/orig-altura-living.jpg", title: "Studio Apartment", size: "400 – 442 SQ FT", price: "Sold Out", type: "Apartment", handover: "Q1 2029", priceAed: 460000, sizeSqft: 421 },
  { img: "/images/orig-altura-tower-2.jpg", title: "1 Bedroom Apartment", size: "752 SQ FT", price: "Ask For Price", type: "Apartment", handover: "Q1 2029", priceAed: 847000, sizeSqft: 752 },
  { img: "/images/orig-cascada-living.jpg", title: "2 Bedroom Apartment", size: "1,109 SQ FT", price: "Ask For Price", type: "Apartment", handover: "Q1 2029", priceAed: 1220000, sizeSqft: 1109 },
  { img: "/images/orig-cascada-bedroom.jpg", title: "3 Bedroom Apartment", size: "1,539 SQ FT", price: "Ask For Price", type: "Apartment", handover: "Q4 2028", priceAed: 1655000, sizeSqft: 1539 },
  { img: "/images/orig-rayhan-th-3br.jpg", title: "3 Bedroom Townhouse", size: "1,862 SQ FT", price: "Ask For Price", type: "Townhouse", handover: "Q4 2028", priceAed: 2691000, sizeSqft: 1862 },
  { img: "/images/orig-waada-park-stream.jpg", title: "4 Bedroom Townhouse", size: "2,605 SQ FT", price: "Ask For Price", type: "Townhouse", handover: "Q4 2028", priceAed: 3063000, sizeSqft: 2605 },
  { img: "/images/orig-raima-villa-4br.jpg", title: "4 Bedroom Villa", size: "3,606 SQ FT", price: "Ask For Price", type: "Villa", handover: "Q4 2028", priceAed: 3900000, sizeSqft: 3606 },
  { img: "/images/orig-raiha-villa-6br.jpg", title: "6 Bedroom Villa", size: "4,564 SQ FT", price: "Ask For Price", type: "Villa", handover: "Q4 2028", priceAed: 5909000, sizeSqft: 4564 },
];

/* Properties listing page (/properties): figures computed from the 8
   verified Waada residences above (PRICE_CARDS), November 2026.
   Median starting price = median of the 8 "From" prices (AED 2,173,000).
   Median price/sq ft = median of per-unit price ÷ size, using size
   midpoints (AED 1,113). Median size = median of the 8 sizes (1,700 sq ft).
   Bedroom mix counts each residence once. Handovers grouped by each
   project's LATEST handover year (Cascada Q4 2028 – Q1 2029 counts in 2029).
   The listing PDF's DLD figures (2,650 results, 624 sales in 12 months,
   AED 679.5M traded, 1,230 tracked units, 58% on-time) could NOT be
   verified as Waada / BT Properties data, so they are NOT published. */
export const LISTING_ANALYTICS = {
  residences: 8,
  projects: 5,
  medianPriceAed: 2173000,
  medianPerSqftAed: 1113,
  medianSizeSqft: 1700,
  sizeMinSqft: 400,
  sizeMaxSqft: 4564,
  priceMinAed: 460000,
  priceMaxAed: 5909000,
  bedroomMix: [
    { label: "Studio", pct: 12.5 },
    { label: "1 bed", pct: 12.5 },
    { label: "2 bed", pct: 12.5 },
    { label: "3 bed", pct: 25 },
    { label: "4 bed", pct: 25 },
    { label: "6 bed", pct: 12.5 },
  ],
  handoversByYear: [
    { year: "2028", count: 3, projects: ["Rayhan 1", "Raima", "Raiha"] },
    { year: "2029", count: 2, projects: ["Altura", "Cascada"] },
  ],
};

/* Waada districts, as shown on the home page's Interactive Map and the
   Community page's map section. */
export const DISTRICTS = [
  { name: "Altura", desc: "Signature Residential Towers", href: "/project/altura" },
  { name: "Cascada", desc: "Terraced Sky Residences", href: "/project/cascada" },
  { name: "Rayhan", desc: "Townhome District", href: "/project/rayhan" },
  { name: "Raima", desc: "4 Bedroom Semi-Detached Villas", href: "/project/raima" },
  { name: "Raiha", desc: "4 & 6 Bedroom Villas", href: "/project/raiha" },
];

/* The real Waada 70/30 payment plan (verified 18 Nov 2026): 10% booking,
   55% during construction, 5% on handover, 30% post-handover over 2 years.
   Same 4 stages as the home page's Payment Plan section. */
export const PAYMENT_PLAN_7030 = [
  { dot: "bg-gold", title: "On Booking", sub: "10% Down payment", pct: "10 %", pill: "bg-gold text-white", tag: "" },
  { dot: "bg-ink", title: "During Construction", sub: "60% During construction", pct: "60 %", pill: "bg-ink text-white", tag: "" },
  { dot: "bg-stone-400", title: "On Handover", sub: "30% On handover", pct: "30 %", pill: "bg-stone-400 text-white", tag: "" },
];

/* Where each Projects dropdown item goes — every item opens its detail
   page (Babar, 18 Nov 2026). Waada master community → /community. */
export const PROJECT_DETAIL_URL: Record<string, string> = {
  "dubai-south-community": "/dubai-south-community",
  "waada-project": "/project/waada",
  altura: "/project/altura",
  "altura-2": "/project/altura-2",
  cascada: "/project/cascada",
  "cascada-2": "/project/cascada-2",
  rayhan: "/project/rayhan",
  raima: "/project/raima",
  raiha: "/project/raiha",
  phase2: "/project/waada-phase-2",
};

/* Listing cards: which unit listing page each PRICE_CARDS index opens.
   Indexes match PRICE_CARDS order. */
export const CARD_DETAIL_URL = [
  "/properties/studio-for-sale-in-altura",
  "/properties/waada-altura-1br-hot-offer",
  "/properties/2-bedroom-apartment-for-sale-in-altura",
  "/properties/3-bedroom-apartment-for-sale-in-cascada",
  "/properties/3-bedroom-townhouse-for-sale-in-rayhan",
  "/properties/4-bedroom-townhouse-for-sale-in-rayhan",
  "/properties/4-bedroom-villa-for-sale-in-raima",
  "/properties/6-bedroom-villa-for-sale-in-raiha",
];

/* Which Waada project each PRICE_CARDS index belongs to (same order).
   Used by the Villas / Apartments / Townhouses listing pages. */
export const CARD_PROJECT = [
  "Altura",
  "Altura",
  "Altura",
  "Cascada",
  "Rayhan 1",
  "Rayhan 1",
  "Raima",
  "Raiha",
];

/* Verified starting price per Waada project (Nov 2026, from the project
   detail pages — e.g. Cascada starts at AED 1,088,000 for a 1-bedroom,
   though its only card on the listing pages is the 3-bedroom at 1,655,000). */
export const PROJECT_FROM_PRICE: Record<string, number> = {
  Altura: 460000,
  Cascada: 1088000,
  "Rayhan 1": 2691000,
  Raima: 3900000,
  Raiha: 5909000,
};

/* Property detail pages (app/properties/[slug]). Only Altura has a detail
   page so far — built from Properties_Details.pdf, but with REAL data:
   the PDF's title was "Altura 2 Dubai South" (unverified), its facts said
   "Villa" and "Handover Q4 2026", its size range was 401–1,289 sq ft, and
   it showed two different payment plans (10/50/40 and 20/40/40). Real:
   Altura is apartment towers (Studio–2 BR, 400–1277 sq ft, handover
   Q1 2029) on the verified 70/30 plan. Its hero/thumbs are Altura's own
   official renders; the PDF's hero was a villa render. */
export const PROPERTY_DETAILS: Record<
  string,
  {
    slug: string;
    name: string;
    shortName?: string;
    paymentPlanTitle?: string;
    location: string;
    status: string;
    beds: string;
    size: string;
    type: string;
    handover: string;
    from: string;
    hero: string;
    gallery: { img: string; alt: string }[];
    overview: string;
    features: string[];
    featuresImg: string;
    floorPlans: { name: string; type?: string; img: string; size: string; price: string; href?: string }[];
    paymentPlan?: "7030" | "soon";
    paymentStages?: typeof PAYMENT_PLAN_7030;
    amenities?: { name: string; icon: string }[];
    faqs?: { q: string; a: string }[];
    faqIntro?: string;
  }
> = {
  waada: {
    slug: "waada",
    name: "Waada",
    shortName: "Waada",
    paymentPlanTitle: "BT Properties Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "Studio-6 Beds",
    size: "400-4,564 sq ft",
    type: "Apartments, Townhouses and Villas",
    handover: "Q4 2028",
    from: "From AED 500,000",
    hero: "/BT/Waada/23.jpg",
    gallery: [
      { img: "/BT/Waada/83.jpg", alt: "Waada community pool and twilight lounge" },
      { img: "/BT/Waada/95.jpg", alt: "Waada residential towers and courtyard pools" },
      { img: "/BT/Waada/106.jpg", alt: "Waada modern townhouses" },
      { img: "/BT/Waada/117.jpg", alt: "Waada luxury villas" },
    ],
    overview:
      "Waada by BT Properties is a master-planned community in Dubai South, offering apartments, townhouses and standalone villas in one connected neighbourhood. One of the most talked-about new launches Dubai South has seen, Waada is off-plan from AED 500,000, with handover in Q4 2028.",
    features: [
      "Integrated Master Community in Dubai South",
      "Apartments, Townhouses and Standalone Villas",
      "Over 10 km of Walking, Cycling and Jogging Trails",
      "Landscaped Parks and Open Green Spaces",
      "Schools, Healthcare, Retail and Mosques Within the Community",
      "Close to Al Maktoum International Airport and Expo City Dubai",
      "Flexible Post-Handover Payment Plan",
    ],
    featuresImg: "/BT/Waada/37.jpg",
    paymentStages: [
      { dot: "bg-gold", title: "On Booking", sub: "10% Down payment", pct: "10 %", pill: "bg-gold text-white", tag: "" },
      { dot: "bg-ink", title: "During Construction", sub: "55% During construction", pct: "55 %", pill: "bg-ink text-white", tag: "" },
      { dot: "bg-bark", title: "On Handover", sub: "5% On handover", pct: "5 %", pill: "bg-bark text-white", tag: "" },
      { dot: "bg-stone-400", title: "Post-Handover", sub: "30% Post-handover over 24 months", pct: "30 %", pill: "bg-stone-400 text-white", tag: "" },
    ],
    amenities: [
      { name: "Swimming pools, infinity pools and kids’ pools", icon: "pool" },
      { name: "Gymnasiums and fitness centers", icon: "fitness" },
      { name: "Yoga and meditation areas", icon: "yoga" },
      { name: "Sports courts and running tracks", icon: "sports" },
      { name: "Jogging and cycling trails", icon: "cycling" },
      { name: "Landscaped gardens and parks", icon: "gardens" },
      { name: "Children’s play areas and kids’ parks", icon: "play" },
      { name: "Amphitheatre and community hall", icon: "cultural" },
      { name: "Restaurants, cafes and retail outlets", icon: "restaurant" },
      { name: "Supermarket and shopping areas", icon: "retail" },
      { name: "Health care center", icon: "hospital" },
      { name: "Schools and day care", icon: "school" },
      { name: "Mosques and religious places", icon: "mosque" },
      { name: "24/7 security and ample parking", icon: "security" },
    ],
    floorPlans: [
      { name: "Studio, 1, 2 and 3 Beds", type: "Apartments", img: "/BT/Waada/109.jpg", size: "400-2,325 sq ft", price: "Ask For Price" },
      { name: "3 and 4 Beds", type: "Townhouses", img: "/BT/Waada/107.jpg", size: "1,882-2,605 sq ft", price: "Ask For Price" },
      { name: "6 Beds (Standalone)", type: "Villas", img: "/BT/Waada/116.jpg", size: "4,564 sq ft", price: "Ask For Price" },
    ],
    faqIntro:
      "Answers to the questions buyers ask most about Waada: prices, the 70/30 payment plan, handover, floor plans and how to book.",
    faqs: [
      {
        q: "What is Waada Dubai South price?",
        a: "The Waada Dubai South price starts from AED 980,000 for apartments. Townhouse and villa prices: Update soon.",
      },
      {
        q: "What is BT Properties Waada payment plan?",
        a: "The BT Properties Waada payment plan is 10% on booking, 55% during construction, 5% on handover and 30% post-handover over 24 months. A 4% government fee applies separately. Confirm in writing which plan applies to your unit.",
      },
      {
        q: "What are Waada floor plans?",
        a: "Waada floor plans include studio to 3-bedroom apartments of 400-2,325 sq ft, 3 and 4-bedroom townhouses of 1,882-2,605 sq ft, and 6-bedroom villas of around 4,564 sq ft.",
      },
      {
        q: "What is Waada handover date?",
        a: "Waada handover date is Q4 2028. Exact completion date: Update soon.",
      },
      {
        q: "Where is Waada located?",
        a: "Waada is located in Dubai South, next to the Expo City Dubai legacy site and close to Al Maktoum International Airport.",
      },
      {
        q: "What types of homes are available at Waada?",
        a: "Waada offers studio, 1, 2 and 3-bedroom apartments, 3 and 4-bedroom townhouses, and 6-bedroom standalone villas.",
      },
      {
        q: "Are there Waada townhouses in Dubai South?",
        a: "Yes, Waada has 3 and 4-bedroom townhouses in Dubai South, sized 1,882 to 2,605 sq ft. Rayhan 1 is the townhouse cluster within the Waada master community.",
      },
      {
        q: "Is Waada one of the new launches in Dubai South?",
        a: "Yes, Waada is a BT Properties new launch in Dubai South. Phase 1 sold out within the first week of launch.",
      },
      {
        q: "Is Waada an off-plan project?",
        a: "Yes, Waada is a Dubai South off-plan master community, with handover in Q4 2028.",
      },
      {
        q: "Who is developing Waada?",
        a: "BT Properties, also listed as BT Holdings, is the developer of Waada.",
      },
    ],
  },
  altura: {
    slug: "altura",
    name: "Altura at Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "Studio–2 Beds",
    size: "400–1277 sq ft",
    type: "Apartment",
    handover: "Q1 2029",
    from: "From AED 460,000",
    hero: "/BT/Altura/original (2).webp",
    gallery: [
      { img: "/BT/Altura/original (1).webp", alt: "Altura signature residential towers at golden hour" },
      { img: "/BT/Altura/original (10).webp", alt: "Altura luxury lobby and concierge reception" },
      { img: "/BT/Altura/original (7).webp", alt: "Landscaped parks and green trails at Waada" },
      { img: "/BT/Altura/original (6).webp", alt: "Aerial view of Altura within Waada Dubai South" },
    ],
    overview:
      "Altura at Waada offers modern studio to 2-bedroom apartments in a self-sufficient Dubai South community, with schools, healthcare, retail and green spaces on your doorstep. Studios are sold out, with 1 and 2-bedroom off-plan apartments scheduled for handover in Q1 2029.",
    features: [
      "Signature Tower Design",
      "Flexible Layouts",
      "Private Terrace & Balcony",
      "Flexible Payment Plan",
      "Self-Sufficient Community",
    ],
    featuresImg: "/BT/Altura/original (9).webp",
    floorPlans: [
      { name: "Studio Apartment", img: "/Floor plan images (2)/Altura floor plan/Studio.png", size: "400–442 sq ft", price: "Sold Out", href: "/properties/studio-for-sale-in-altura" },
      { name: "1 BR Waada Altura - Hot Offer", img: "/Floor plan images (2)/Altura floor plan/1 bedroom.png", size: "from 750 sq.ft", price: "Ask For Price", href: "/properties/waada-altura-1br-hot-offer" },
      { name: "2 Bedroom Apartment", img: "/Floor plan images (2)/Altura floor plan/2 bedroom.png", size: "1130–1277 sq ft", price: "Ask For Price", href: "/properties/2-bedroom-apartment-for-sale-in-altura" },
    ],
    faqIntro:
      "Answers to the questions buyers ask most about Altura at Waada: availability, prices, the 10/60/30 payment plan, handover, floor plans and how to book.",
    faqs: [
      {
        q: "What is Altura at Waada price?",
        a: "Studios at Altura at Waada are sold out. Prices for available 1-bedroom and 2-bedroom apartments are provided on request (Ask For Price) and vary by floor, view and release, so confirm the exact unit price in writing with the BT Properties sales team before booking.",
      },
      {
        q: "What is Altura at Waada payment plan?",
        a: "The Altura at Waada payment plan is 10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm the exact payment schedule for your chosen unit in writing with BT Properties before booking.",
      },
      {
        q: "What are Altura at Waada floor plans?",
        a: "Altura at Waada floor plans cover studio apartments of 400-442 sq ft (currently sold out), 1-bedroom apartments of 744-757 sq ft, and 2-bedroom apartments of 1,130-1,277 sq ft.",
      },
      {
        q: "What is Altura at Waada handover date?",
        a: "Altura at Waada handover is planned for Q1 2029. Altura at Waada is an off-plan apartment project in Waada, Dubai South.",
      },
      {
        q: "Where is Altura at Waada located?",
        a: "Altura at Waada is located inside Waada in Dubai South, a few minutes from Al Maktoum International Airport and next to Expo City Dubai.",
      },
      {
        q: "What types of apartments are available at Altura at Waada?",
        a: "Altura at Waada features studio, 1-bedroom and 2-bedroom apartments sized 400 to 1,277 sq ft. Studios are currently sold out, while 1-bedroom and 2-bedroom apartments are available.",
      },
      {
        q: "Is Altura at Waada an off-plan project?",
        a: "Yes, Altura at Waada is an off-plan apartment project in Waada, Dubai South, with handover planned for Q1 2029.",
      },
      {
        q: "Who is developing Altura at Waada?",
        a: "BT Properties is the developer of Altura at Waada in Dubai South.",
      },
    ],
  },
  "altura-2": {
    slug: "altura-2",
    name: "Altura 2 at Waada",
    shortName: "Altura 2",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "Studio-2 Beds",
    size: "745-1,252 sq ft",
    type: "Apartment",
    handover: "Q1 2029",
    from: "From AED 899,000",
    hero: "/BT/altura 2/original (12).webp",
    gallery: [
      { img: "/BT/altura 2/original (1).webp", alt: "Altura 2 geometric residential towers" },
      { img: "/BT/altura 2/original (3).webp", alt: "Altura 2 apartment living and dining room" },
      { img: "/BT/altura 2/original (2).webp", alt: "Altura 2 luxury lobby and reception" },
      { img: "/BT/altura 2/original.webp", alt: "Altura 2 aerial community view in Waada" },
    ],
    overview:
      "Altura 2 at Waada offers modern studio, 1 and 2-bedroom apartments in the second phase of the Altura development, within the master-planned Waada Dubai South community. Off-plan from AED 899,000, with handover in Q1 2029.",
    features: [
      "Clean Geometric Tower Design",
      "Studio, 1 and 2 Bedroom Layouts",
      "Large Windows with Natural Light",
      "Balconies and Open Views",
      "Flexible Post-Handover Payment Plan",
      "Walkable, Green Master Community",
      "Second Phase of Altura",
    ],
    featuresImg: "/BT/altura 2/original (1).webp",
    paymentStages: [
      { dot: "bg-gold", title: "On Booking", sub: "10% Down payment on booking", pct: "10 %", pill: "bg-gold text-white", tag: "" },
      { dot: "bg-ink", title: "During Construction", sub: "60% During construction", pct: "60 %", pill: "bg-ink text-white", tag: "" },
      { dot: "bg-stone-400", title: "Post-Handover", sub: "30% Post-handover over 24 months", pct: "30 %", pill: "bg-stone-400 text-white", tag: "" },
    ],
    amenities: [
      { name: "Swimming pool and infinity pool", icon: "pool" },
      { name: "Kids’ pool and kids’ play area", icon: "water-play" },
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
    ],
    floorPlans: [
      {
        name: "Studio Apartment",
        img: "/Blurred L-Shaped Apartment Floor Plan.png",
        size: "Update soon",
        price: "Sold Out",
        href: "/properties/studio-apartment-for-sale-in-altura-2",
      },
      {
        name: "1 Bedroom Apartment",
        img: "/Blurred L-Shaped Apartment Floor Plan.png",
        size: "From 745 sq ft",
        price: "Ask For Price",
        href: "/properties/1-bedroom-apartment-for-sale-in-altura-2",
      },
      {
        name: "2 Bedroom Apartment",
        img: "/Blurred L-Shaped Apartment Floor Plan.png",
        size: "Up to 1,252 sq ft",
        price: "Ask For Price",
        href: "/properties/2-bedroom-apartment-for-sale-in-altura-2",
      },
    ],
    faqs: [
      {
        q: "What is Altura 2 at Dubai South price?",
        a: "The Altura 2 at Dubai South price starts from AED 899,000. Separate starting prices for studio, 1-bedroom and 2-bedroom apartments: Update soon.",
      },
      {
        q: "What is Altura 2 at Dubai South payment plan?",
        a: "The Altura 2 at Dubai South payment plan is 10% on booking, 60% during construction and 30% post-handover over 24 months. A 4% government fee applies separately. Confirm in writing which plan applies to your unit.",
      },
      {
        q: "What are Altura 2 at Dubai South floor plans?",
        a: "Altura 2 at Dubai South floor plans include studio, 1-bedroom and 2-bedroom apartments, sized from 745 sq ft to 1,252 sq ft. Detailed layouts are available on request.",
      },
      {
        q: "What is Altura 2 at Dubai South handover date?",
        a: "The Altura 2 at Dubai South handover date is Q1 2029. Exact completion date: Update soon.",
      },
      {
        q: "Where is Altura 2 at Waada located?",
        a: "Altura 2 at Waada is located in Waada Dubai South, in the Waada by Bahria Town master community.",
      },
      {
        q: "What types of apartments are available at Altura 2 at Waada?",
        a: "Altura 2 at Waada offers studio, 1-bedroom and 2-bedroom apartments. Buyers looking for a 1 bedroom apartment Dubai South or a 2 bedroom apartment Dubai South will find both options in this project.",
      },
      {
        q: "Is Altura 2 at Waada an off-plan project?",
        a: "Yes, Altura 2 at Waada is an off-plan apartment project in Waada Dubai South, with handover in Q1 2029.",
      },
      {
        q: "Who is developing Altura 2 at Waada?",
        a: "BT Holdings is the developer of Altura 2 at Waada. The project is also searched as Altura 2 by BT Properties.",
      },
    ],
  },
  cascada: {
    slug: "cascada",
    name: "Cascada at Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "1-3 Beds",
    size: "760-2,812 sq ft",
    type: "Apartment",
    handover: "Q4 2028",
    from: "From AED 1,088,000",
    hero: "/BT/Cascada/original (13).webp",
    gallery: [
      { img: "/BT/Cascada/original (1).webp", alt: "Cascada apartment living and dining room" },
      { img: "/BT/Cascada/original (5).webp", alt: "Cascada luxury bedroom suite" },
      { img: "/BT/Cascada/original (2).webp", alt: "Cascada terraced towers and pool courtyard" },
      { img: "/BT/Cascada/original.webp", alt: "Aerial view of Cascada within Waada" },
    ],
    overview:
      "Cascada at Waada offers modern 1 to 3-bedroom apartments in a 16-floor mid-rise tower with cascading architecture, in the master-planned Waada Dubai South community. Off-plan from AED 1,088,000, with handover in Q4 2028.",
    features: [
      "Cascading Tower Design",
      "16-Floor Mid-Rise Building",
      "Floor-to-Ceiling Windows",
      "Smart Home Technology",
      "Resort-Style Pools and Cabanas",
      "Flexible Payment Plan",
      "Freehold Ownership",
    ],
    featuresImg: "/BT/Cascada/original (3).webp",
    amenities: [
      { name: "Leisure pool and kids’ pool", icon: "pool" },
      { name: "Outdoor lounge and cabanas", icon: "lounge" },
      { name: "Landscaped walkways and recreational lawns", icon: "gardens" },
      { name: "State-of-the-art fitness center", icon: "fitness" },
      { name: "Yoga and meditation areas", icon: "yoga" },
      { name: "Children’s play zones", icon: "play" },
      { name: "Multi-purpose community room", icon: "cultural" },
      { name: "BBQ and picnic areas", icon: "bbq" },
      { name: "24/7 security and concierge services", icon: "security" },
      { name: "Smart parking", icon: "parking" },
      { name: "Retail outlets and community cafes", icon: "retail" },
    ],
    floorPlans: [
      {
        name: "1 Bedroom Apartment",
        img: "/Floor plan images (2)/Cascada 1/1 bedroom .png",
        size: "760 sq ft",
        price: "Ask For Price",
        href: "/properties/1-bedroom-apartment-for-sale-in-cascada",
      },
      {
        name: "2 Bedroom Apartment",
        img: "/Floor plan images (2)/Cascada 1/2 bedroom.png",
        size: "1,084-1,753 sq ft",
        price: "Ask For Price",
        href: "/properties/2-bedroom-apartment-for-sale-in-cascada",
      },
      {
        name: "3 Bedroom Apartment",
        img: "/Floor plan images (2)/Cascada 1/3 bedroom.png",
        size: "1,534-2,812 sq ft",
        price: "Ask For Price",
        href: "/properties/3-bedroom-apartment-for-sale-in-cascada",
      },
    ],
    faqIntro:
      "Answers to the questions buyers ask most about Cascada at Waada: prices, the 10/60/30 payment plan, 1 to 3-bedroom floor plans, handover and how to book.",
    faqs: [
      {
        q: "What is Cascada at Dubai South price?",
        a: "The Cascada at Dubai South price starts from AED 1,088,000 for a 1-bedroom apartment. 2-bedroom apartments start from AED 1,503,000 and 3-bedroom apartments from AED 2,108,000 (unit-level pricing is shared on request).",
      },
      {
        q: "What is Cascada at Dubai South payment plan?",
        a: "The Cascada at Dubai South payment plan is 10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm in writing which plan applies to your unit.",
      },
      {
        q: "What are Cascada at Dubai South floor plans?",
        a: "Cascada at Dubai South floor plans include a 1-bedroom apartment of 760 sq ft, 2-bedroom apartments of 1,084-1,753 sq ft, and 3-bedroom apartments of 1,534-2,812 sq ft.",
      },
      {
        q: "What is Cascada at Dubai South handover date?",
        a: "The Cascada at Dubai South handover date is Q4 2028, with expected completion on 31 October 2028. Cascada at Waada is an off-plan project.",
      },
      {
        q: "Where is Cascada at Waada located?",
        a: "Cascada at Waada is located inside the Dubai South district within the Waada master community.",
      },
      {
        q: "What types of apartments are available at Cascada at Waada?",
        a: "Cascada at Waada offers 1-bedroom, 2-bedroom and 3-bedroom apartments, sized 760 to 2,812 sq ft. Buyers looking for a 1 bedroom apartment Dubai South or a 2 bedroom apartment Dubai South will find both options in this project.",
      },
      {
        q: "Is Cascada at Waada an off-plan project?",
        a: "Yes, Cascada at Waada is an off-plan apartment project in Waada Dubai South, with handover in Q4 2028.",
      },
      {
        q: "Is Cascada at Waada freehold?",
        a: "Yes, Cascada at Waada is freehold, so local and international buyers can own their units outright.",
      },
      {
        q: "Who is developing Cascada at Waada?",
        a: "BT Properties is the developer of Cascada at Waada in Dubai South.",
      },
    ],
  },
  "cascada-2": {
    slug: "cascada-2",
    name: "Cascada 2 at Waada",
    shortName: "Cascada 2",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "1-3 Beds",
    size: "760-2,812 sq ft",
    type: "Apartment",
    handover: "March 2029",
    from: "Ask for Price",
    hero: "/images/orig-cascada-exterior-2.jpg",
    gallery: [
      { img: "/images/orig-cascada-lobby-1.jpg", alt: "Cascada 2 reception lobby and resident lounge" },
      { img: "/images/orig-cascada-dining.jpg", alt: "Cascada 2 dining and living area" },
      { img: "/images/orig-cascada-kitchen.jpg", alt: "Cascada 2 contemporary fitted kitchen" },
      { img: "/images/orig-cascada-exterior-1.jpg", alt: "Cascada 2 entrance driveway and facade" },
    ],
    overview:
      "Cascada 2 at Waada is the second phase of the Cascada apartment development by BT Properties in Dubai South, pairing 1 to 3-bedroom residences with a 30% post-handover payment plan over 24 months. Phase-released pricing is available on request (Ask for Price), with handover scheduled for March 2029.",
    features: [
      "1, 2 and 3 Bedroom Layouts",
      "Contemporary Floor Plans with Premium Fixtures",
      "Landscaped Parks and Play Areas",
      "Retail and Commercial Zone Near the Entrance",
      "Flexible Post-Handover Payment Plan",
      "Gated Entrances and Modern Security",
      "Second Phase of Cascada",
    ],
    featuresImg: "/BT/Cascada/original (2).webp",
    paymentStages: [
      { dot: "bg-gold", title: "On Booking", sub: "10% Down payment on booking", pct: "10 %", pill: "bg-gold text-white", tag: "" },
      { dot: "bg-ink", title: "During Construction", sub: "60% During construction", pct: "60 %", pill: "bg-ink text-white", tag: "" },
      { dot: "bg-stone-400", title: "Post-Handover (24 Months)", sub: "30% Post-handover over 24 months", pct: "30 %", pill: "bg-stone-400 text-white", tag: "30% post-handover over 24 months" },
    ],
    amenities: [
      { name: "Swimming pool and infinity pool", icon: "pool" },
      { name: "Kids’ pool and kids’ play area", icon: "water-play" },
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
    ],
    floorPlans: [
      {
        name: "1 Bedroom Apartment",
        img: "/Floor plan images (2)/Cascada 2/1 bedroom.png",
        size: "From 760 sq ft",
        price: "Ask For Price",
        href: "/properties/1-bedroom-apartment-for-sale-in-cascada-2",
      },
      {
        name: "2 Bedroom Apartment",
        img: "/Floor plan images (2)/Cascada 2/2 bedroom.png",
        size: "Shared on request",
        price: "Ask For Price",
        href: "/properties/2-bedroom-apartment-for-sale-in-cascada-2",
      },
      {
        name: "3 Bedroom Apartment",
        img: "/Floor plan images (2)/Cascada 2/3 bedroom.png",
        size: "Up to 2,812 sq ft",
        price: "Ask For Price",
        href: "/properties/3-bedroom-apartment-for-sale-in-cascada-2",
      },
    ],
    faqIntro:
      "Answers to the questions buyers ask most about Cascada 2 at Waada: phase-released pricing, the 24-month post-handover payment plan, floor plans, March 2029 handover and ownership.",
    faqs: [
      {
        q: "What is Cascada 2 at Dubai South price?",
        a: "Prices for Cascada 2 are released by phase. Send an enquiry and the sales team will share the current price list for the apartment type you choose.",
      },
      {
        q: "What is Cascada 2 at Dubai South payment plan?",
        a: "The Cascada 2 at Dubai South payment plan is 10% on booking, 60% during construction and 30% post-handover over 24 months. A 4% government fee applies separately. Confirm the exact instalment schedule in writing with BT Properties.",
      },
      {
        q: "What are Cascada 2 at Dubai South floor plans?",
        a: "Cascada 2 floor plans cover 1-bedroom, 2-bedroom and 3-bedroom apartments ranging from 760 to 2,812 sq ft. Prices for Cascada 2 are released by phase — send an enquiry and the sales team will share the current price list and layout sheets for the apartment type you choose.",
      },
      {
        q: "What is Cascada 2 at Dubai South handover date?",
        a: "The Cascada 2 at Dubai South handover date is March 2029.",
      },
      {
        q: "Where is Cascada 2 at Waada located?",
        a: "Cascada 2 at Waada is located inside Waada in Dubai South, close to Al Maktoum International Airport (10 minutes) and Expo City Dubai (15 minutes).",
      },
      {
        q: "What types of apartments are available at Cascada 2 at Waada?",
        a: "Cascada 2 at Waada offers 1-bedroom, 2-bedroom and 3-bedroom apartments in the second phase of the Cascada development, with post-handover payment terms.",
      },
      {
        q: "Is Cascada 2 at Waada an off-plan project?",
        a: "Yes, Cascada 2 at Waada is an off-plan apartment phase in Waada, Dubai South, with handover scheduled for March 2029.",
      },
      {
        q: "Is Cascada 2 at Waada freehold?",
        a: "Yes, Cascada 2 at Waada is freehold, allowing both UAE residents and international buyers to own their apartments outright.",
      },
      {
        q: "Who is developing Cascada 2 at Waada?",
        a: "BT Properties is the developer of Cascada 2 at Waada in Dubai South.",
      },
    ],
  },
  rayhan: {
    slug: "rayhan",
    name: "Rayhan 1 at Waada",
    shortName: "Rayhan 1",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "3-4 Beds",
    size: "2,731-2,943 sq ft",
    type: "Townhouse",
    handover: "Q4 2028",
    from: "From AED 2,700,000",
    hero: "/BT/rayhan/original (6).webp",
    gallery: [
      { img: "/BT/rayhan/original (5).webp", alt: "Rayhan 1 townhouse front facade" },
      { img: "/BT/rayhan/original (3).webp", alt: "Rayhan 1 townhouse living and dining room" },
      { img: "/BT/rayhan/original (4).webp", alt: "Rayhan 1 master bedroom with terrace" },
      { img: "/BT/rayhan/original (1).webp", alt: "Rayhan 1 sunlit fitted kitchen" },
    ],
    overview:
      "Rayhan 1 at Waada offers modern 3 and 4-bedroom townhouses in a family-focused cluster within the Waada Dubai South master community. Off-plan from AED 2,700,000, with handover in Q4 2028.",
    features: [
      "3 and 4 Bedroom Townhouses",
      "Maid’s Room Included",
      "Mediterranean-Inspired Landscaping",
      "End-of-Cluster 4 Bedroom Units",
      "Private Outdoor Space",
      "Flexible Payment Plan",
      "Walking, Cycling and Jogging Networks",
    ],
    featuresImg: "/BT/rayhan/original (7).webp",
    amenities: [
      { name: "Fully equipped gym", icon: "fitness" },
      { name: "Swimming pool", icon: "pool" },
      { name: "Safe children’s play areas", icon: "play" },
      { name: "Pedestrian, cycling and jogging networks", icon: "cycling" },
      { name: "Forest-inspired trails", icon: "trails" },
      { name: "Landscaped open green spaces", icon: "gardens" },
      { name: "School and nursery within the wider Waada community", icon: "school" },
      { name: "Community cultural center within the wider Waada community", icon: "cultural" },
    ],
    floorPlans: [
      {
        name: "3 Bedroom Townhouse",
        img: "/Blurred L-Shaped Apartment Floor Plan.png",
        size: "2,731 sq ft",
        price: "Ask For Price",
        href: "/properties/3-bedroom-townhouse-for-sale-in-rayhan",
      },
      {
        name: "4 Bedroom Townhouse",
        img: "/Blurred L-Shaped Apartment Floor Plan.png",
        size: "2,934-2,943 sq ft",
        price: "Ask For Price",
        href: "/properties/4-bedroom-townhouse-for-sale-in-rayhan",
      },
    ],
    faqIntro:
      "Answers to the questions buyers ask most about Rayhan 1 at Waada: prices, payment plan, townhouse sizes, DLD registration, handover and how to book.",
    faqs: [
      {
        q: "What is Rayhan 1 at Dubai South price?",
        a: "The Rayhan 1 at Dubai South price starts from AED 2,700,000 for a 3-bedroom townhouse (launch price; current unit availability and pricing are shared on request). Four bedroom townhouse prices are shared with the current price list on request.",
      },
      {
        q: "What is Rayhan 1 at Dubai South payment plan?",
        a: "The Rayhan 1 at Dubai South payment plan is 10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm in writing which plan applies to your unit.",
      },
      {
        q: "What are Rayhan 1 at Dubai South floor plans?",
        a: "Rayhan 1 at Dubai South floor plans include 3-bedroom townhouses of 2,731 sq ft and 4-bedroom townhouses of 2,934-2,943 sq ft.",
      },
      {
        q: "What is Rayhan 1 at Dubai South handover date?",
        a: "The Rayhan 1 at Dubai South handover date is Q4 2028. In the Dubai Land Department register (project 3730), construction started in November 2025 with planned completion on 31 October 2028.",
      },
      {
        q: "Where is Rayhan 1 at Waada located?",
        a: "Rayhan 1 at Waada is located in Waada, Dubai South, close to Al Maktoum International Airport (10 minutes) and Expo City Dubai (15 minutes).",
      },
      {
        q: "What types of townhouses are available at Rayhan 1 at Waada?",
        a: "Rayhan 1 at Waada comprises 730 townhouses in total: 506 three-bedroom townhouses and 224 four-bedroom townhouses.",
      },
      {
        q: "Is Rayhan 1 at Waada an off-plan project?",
        a: "Yes, Rayhan 1 at Waada is an off-plan townhouse project registered with the Dubai Land Department (project 3730), with handover in Q4 2028.",
      },
      {
        q: "Who is developing Rayhan 1 at Waada?",
        a: "BT Properties is the developer of Rayhan 1 at Waada in Dubai South.",
      },
    ],
  },
  raima: {
    slug: "raima",
    name: "Raima at Waada",
    shortName: "Raima",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "4 Beds",
    size: "3,606 sq ft",
    type: "Villa",
    handover: "Q4 2028",
    from: "Ask for Price",
    hero: "/BT/raima/1784016077_9297_raima-by-bt-properties-villas.jpg",
    gallery: [
      { img: "/BT/raima/1784016077_7904_raima-by-bt-properties-villas-img1.jpg", alt: "Raima at Waada double-height living and dining room" },
      { img: "/BT/raima/1784016077_6454_raima-by-bt-properties-villas-img2.jpg", alt: "Raima at Waada master bedroom with terrace" },
      { img: "/BT/raima/1784016077_1371_raima-by-bt-properties-villas-img3.jpg", alt: "Raima at Waada modern fitted kitchen" },
      { img: "/BT/raima/1784016077_4659_raima-by-bt-properties-villas-img4.jpg", alt: "Raima at Waada travertine bathroom" },
    ],
    overview:
      "Raima at Waada offers semi-detached 4-bedroom villas in the master-planned Waada community of Dubai South, by BT Properties. Each villa comes with a private garden and terrace, with spacious living and dining areas designed for family life. Off-plan, with handover in Q4 2028. Ask for price.",
    features: [
      "Semi-Detached 4 Bedroom Villas",
      "Private Garden and Terrace",
      "Spacious Living and Dining Areas",
      "Family-Friendly Community",
      "Access to Pools, Parks and Clubhouse",
      "Flexible Post-Handover Payment Plan",
    ],
    featuresImg: "/BT/raima/1784016077_5762_raima-by-bt-properties-villas-img5.jpg",
    paymentStages: [
      { dot: "bg-gold", title: "On Booking", sub: "10% Down payment on booking", pct: "10 %", pill: "bg-gold text-white", tag: "" },
      { dot: "bg-ink", title: "During Construction", sub: "55% During construction", pct: "55 %", pill: "bg-ink text-white", tag: "" },
      { dot: "bg-bark", title: "On Handover", sub: "5% On handover", pct: "5 %", pill: "bg-bark text-white", tag: "" },
      { dot: "bg-stone-400", title: "Post-Handover", sub: "30% Post-handover over 2 years", pct: "30 %", pill: "bg-stone-400 text-white", tag: "" },
    ],
    amenities: [
      { name: "International school", icon: "school" },
      { name: "Nursery and kindergartens", icon: "nursery" },
      { name: "Hospital", icon: "hospital" },
      { name: "Community mosque", icon: "mosque" },
      { name: "Retail centres", icon: "retail" },
      { name: "5-star hotel", icon: "hotel" },
      { name: "Cultural centre", icon: "cultural" },
      { name: "Parks and linear parks", icon: "parks" },
      { name: "Walking and cycling paths", icon: "cycling" },
      { name: "Sports courts", icon: "sports" },
      { name: "Eiffel Tower and fountain", icon: "eiffel" },
      { name: "150,000+ m² of green space", icon: "green" },
    ],
    floorPlans: [
      {
        name: "4 Bed",
        type: "Villa",
        img: "/Blurred L-Shaped Apartment Floor Plan.png",
        size: "3,606 sq ft",
        price: "Ask For Price",
        href: "/properties/4-bedroom-villa-for-sale-in-raima",
      },
    ],
    faqIntro:
      "Answers to the questions buyers ask most about Raima at Waada: availability, pricing on request, the 10/55/5/30 payment plan, 4-bedroom villa size, handover and how to book.",
    faqs: [
      {
        q: "What is Raima at Waada price?",
        a: "Prices for Raima at Waada are not published publicly and are shared per release on request (Ask For Price) for the 4-bedroom semi-detached villa of 3,606 sq ft. Contact the BT Properties sales team for the current price list and availability.",
      },
      {
        q: "What is Raima at Waada payment plan?",
        a: "The Raima at Waada payment plan is 10% on booking, 55% during construction, 5% on handover and 30% post-handover over 2 years. A 4% DLD registration fee applies separately. Instalments can vary by release, so confirm in writing which plan applies to your unit.",
      },
      {
        q: "What are Raima at Waada floor plans?",
        a: "Raima at Waada floor plans include 4-bedroom semi-detached villas of 3,606 sq ft. Detailed layouts are available on request.",
      },
      {
        q: "What is Raima at Waada handover date?",
        a: "Raima at Waada handover date is Q4 2028. Exact completion dates are confirmed in writing with BT Properties at booking.",
      },
      {
        q: "Where is Raima at Waada located?",
        a: "Raima at Waada is located in Waada, Dubai South, close to Al Maktoum International Airport (10 minutes) and Expo City Dubai (15 minutes).",
      },
      {
        q: "What types of villas are available at Raima at Waada?",
        a: "Raima at Waada offers 4-bedroom semi-detached villas with a private garden and terrace. Buyers looking for a 4 bedroom villa Dubai South will find this option in the project.",
      },
      {
        q: "Is Raima at Waada an off-plan project?",
        a: "Yes, Raima at Waada is an off-plan villa project in Waada, Dubai South, with handover in Q4 2028.",
      },
      {
        q: "Who is developing Raima at Waada?",
        a: "BT Properties is the developer of Raima at Waada in Dubai South.",
      },
    ],
  },
  raiha: {
    slug: "raiha",
    name: "Raiha Villas at Waada",
    shortName: "Raiha",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "4-6 Beds",
    size: "3,638-5,053 sq ft",
    type: "Villa",
    handover: "Q4 2028",
    from: "From AED 4,900,000",
    hero: "/BT/raiha villas/original (9).webp",
    gallery: [
      { img: "/BT/raiha villas/original (2).webp", alt: "Raiha Villas overlooking landscaped gardens" },
      { img: "/BT/raiha villas/original.webp", alt: "Double-height living and dining room at Raiha Villas" },
      { img: "/BT/raiha villas/original (3).webp", alt: "Master bedroom with terrace at Raiha Villas" },
      { img: "/BT/raiha villas/original (6).webp", alt: "Contemporary bedroom suite at Raiha Villas" },
    ],
    overview:
      "Raiha Villas at Waada is a 4 and 6-bedroom villa-only enclave in Waada, Dubai South, offering semi-detached and standalone residences. Off-plan from AED 4,900,000, with handover in Q4 2028.",
    features: [
      "Villa-only community in Waada",
      "4 and 6 Bedroom Layouts",
      "Standalone and Semi-Detached Options",
      "Flexible Payment Plan",
      "Near Waada Retail Centre, Central Park, School and Hospital",
      "Freehold Ownership",
    ],
    featuresImg: "/BT/raiha villas/original (8).webp",
    amenities: [
      { name: "Gym and fitness area", icon: "fitness" },
      { name: "Basketball court", icon: "basketball" },
      { name: "Football pitch", icon: "football" },
      { name: "Jogging track", icon: "trails" },
      { name: "Cycling track", icon: "cycling" },
      { name: "Children’s pool", icon: "water-play" },
      { name: "BBQ area", icon: "bbq" },
      { name: "Entertainment room", icon: "lounge" },
      { name: "Business center", icon: "business" },
      { name: "Healthcare center", icon: "hospital" },
      { name: "Mosque and school within the wider Waada community", icon: "mosque" },
    ],
    floorPlans: [
      {
        name: "4 Bedroom Villa",
        img: "/Floor plan images (2)/Raiha/4 bedroom.png",
        size: "From 3,638 sq ft",
        price: "Ask For Price",
        href: "/properties/4-bedroom-villa-for-sale-in-raiha",
      },
      {
        name: "6 Bedroom Villa",
        img: "/Floor plan images (2)/Raiha/blurred_l-shaped_apartment_floor_plan_1024.png",
        size: "Up to 5,053 sq ft",
        price: "Ask For Price",
        href: "/properties/6-bedroom-villa-for-sale-in-raiha",
      },
    ],
    faqIntro:
      "Answers to the questions buyers ask most about Raiha Villas at Waada: prices, payment plan, 4 and 6-bedroom villa layouts, ownership, handover and how to book.",
    faqs: [
      {
        q: "What is Raiha at Dubai South price?",
        a: "The Raiha at Dubai South price starts from AED 4,900,000 for a 4-bedroom villa. Six bedroom villa prices are shared with the current price list on request.",
      },
      {
        q: "What is Raiha at Dubai South payment plan?",
        a: "The Raiha at Dubai South payment plan is 10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm in writing which plan applies to your unit.",
      },
      {
        q: "What are Raiha at Dubai South floor plans?",
        a: "Raiha at Dubai South floor plans include 4-bedroom villas from 3,638 sq ft and 6-bedroom villas of around 5,053 sq ft.",
      },
      {
        q: "What is Raiha at Dubai South handover date?",
        a: "The Raiha at Dubai South handover date is Q4 2028. Exact milestone and completion dates are confirmed in writing with BT Properties at booking.",
      },
      {
        q: "Where is Raiha Villas located?",
        a: "Raiha Villas is located in Waada, Dubai South, close to Waada Retail Centre, Central Park, School and Hospital, and 10 minutes from Al Maktoum International Airport.",
      },
      {
        q: "What types of villas are available at Raiha Villas at Waada?",
        a: "Raiha Villas at Waada offers 4-bedroom and 6-bedroom villas, in semi-detached and standalone layouts. Buyers looking for a 4 bedroom villa Dubai South or a 6 bedroom villa Dubai South will find both options in this project.",
      },
      {
        q: "Is Raiha Villas an off-plan project?",
        a: "Yes, Raiha Villas is an off-plan villa project in Waada, Dubai South, with handover in Q4 2028.",
      },
      {
        q: "Is Raiha Villas freehold?",
        a: "Yes, Raiha Villas is freehold, so local and international buyers can own their villas outright.",
      },
      {
        q: "Who is developing Raiha Villas at Waada?",
        a: "BT Properties is the developer of Raiha Villas at Waada in Dubai South.",
      },
    ],
  },
  "waada-phase-2": {
    slug: "waada-phase-2",
    name: "Waada Phase 2",
    location: "Waada, Dubai South · by BT Properties",
    status: "COMING SOON",
    beds: "",
    size: "",
    type: "",
    handover: "",
    from: "Announcing soon",
    hero: "/BT/Waada/82.jpg",
    gallery: [
      { img: "/BT/Waada/118.jpg", alt: "Waada Phase 2 double-height living room" },
      { img: "/images/orig-waada-cultural-centre-lake.jpg", alt: "Waada community cultural centre, lake and landscaped park" },
      { img: "/BT/Waada/128.jpg", alt: "Waada Phase 2 lounge and dining interior" },
      { img: "/BT/Waada/121.jpg", alt: "Waada Phase 2 master bedroom suite" },
    ],
    overview:
      "BT Dubai South is the new master community that is quickly becoming the favourite option for buyers looking for great value and a family friendly community. Developed by BT Properties, it is a self sufficient community with a vast range of lifestyle amenities, educational options, healthcare services and retail outlets.",
    features: [
      "Master-planned community",
      "Schools, healthcare & retail within walking distance",
      "150,000+ m² green space",
      "Family friendly community",
      "Eiffel Tower & dancing fountain",
    ],
    featuresImg: "/BT/Waada/15.jpg",
    floorPlans: [],
    paymentPlan: "soon",
    faqIntro:
      "Answers to the questions buyers ask most about Waada Phase 2: launch status, prices, how to register interest and community location.",
    faqs: [
      {
        q: "What is Waada Phase 2?",
        a: "Waada Phase 2 is the next phase of Waada, the master community by BT Properties in Dubai South. Its homes, prices and payment plan will be announced by the developer at launch.",
      },
      {
        q: "When will Waada Phase 2 prices be announced?",
        a: "Prices and the payment plan are announced at launch. Register your interest on this page and the sales team will share the launch details first.",
      },
      {
        q: "How can I register for Waada Phase 2?",
        a: "Leave your name, email and phone number in the form on this page. The sales team will contact you when registrations open.",
      },
      {
        q: "Where is Waada Phase 2 located?",
        a: "Waada Phase 2 is part of Waada in Dubai South, close to Al Maktoum International Airport and Expo City Dubai.",
      },
    ],
  },
};

/* Insights articles (Market_Insights.pdf, Nov 2026). The PDF carried only
   titles + dates — no article bodies. Every body below was WRITTEN for this
   site from verified Waada / Dubai South facts only (prices, 70/30 plan,
   amenities, master plan, location). No DLD transaction figures, no resale
   or yield claims, no invented market statistics anywhere. Dates are the
   PDF's publication dates. */
export type ArticleSection = { heading: string; paragraphs: string[] };
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
  sections: ArticleSection[];
};

/* Golden Visa (UAE property route, AED 2,000,000 threshold): the Waada
   residences at or above AED 2,000,000, computed from PRICE_CARDS (Nov 2026).
   Smaller residences can be combined to reach the threshold. */
export const GOLDEN_VISA_QUALIFYING = [
  { name: "3 Bedroom Townhouse", project: "Rayhan 1", priceAed: 2691000 },
  { name: "4 Bedroom Townhouse", project: "Rayhan 1", priceAed: 3063000 },
  { name: "4 Bedroom Villa", project: "Raima", priceAed: 3900000 },
  { name: "6 Bedroom Villa", project: "Raiha", priceAed: 5909000 },
];

export const ARTICLES: Article[] = [
  {
    slug: "market-outlook-2026",
    title: "Bahria Town Dubai: Market Outlook 2026",
    excerpt: "A detailed look at demand, pricing and growth potential.",
    date: "10 Nov 2026",
    category: "Market Report",
    image: "/images/orig-waada-aerial-towers.jpg",
    imageAlt: "Aerial view of the Waada master community towers — Bahria Town Dubai",
    sections: [
      {
        heading: "Demand: a new city taking shape",
        paragraphs: [
          "Waada sits inside Dubai South, a 145 sq km master development built around Al Maktoum International Airport. The city is planned for around one million residents and 500,000 jobs, with dedicated residential, aviation, logistics, commercial, business and golf districts.",
          "Residential development is concentrated in the Residential District — neighbourhoods such as The Pulse, South Bay, Hayat, South Living and South Square — and Waada by BT Properties is the newest master community in that district, on the eastern edge of the plan beside Expo City Dubai.",
        ],
      },
      {
        heading: "Pricing: what Waada actually costs",
        paragraphs: [
          "Eight residences are on sale across five projects. A Studio at Altura starts at AED 460,000; a 1-bedroom apartment at AED 847,000; a 2-bedroom at AED 1,220,000; a 3-bedroom apartment at AED 1,655,000; a 3-bedroom townhouse at AED 2,691,000; a 4-bedroom townhouse at AED 3,063,000; a 4-bedroom villa at AED 3,900,000; and a 6-bedroom standalone villa at AED 5,909,000.",
          "Computed from those eight starting prices (November 2026), the median starting price is AED 2,173,000 and the median price is AED 1,113 per sq ft. Handover runs from Q4 2028 to Q1 2029, and every residence is sold on the same 70/30 payment plan.",
        ],
      },
      {
        heading: "Growth potential — and what we don't claim",
        paragraphs: [
          "The case for Waada rests on three things that are already true: the location (around 10 minutes from Al Maktoum International Airport, 15 minutes from Expo City Dubai), the terms (70/30 with 30% paid after handover over two years), and the scale of the city growing around it — airport expansion, Etihad Rail and the wider Dubai South build-out.",
          "One thing this outlook does not do is quote resale or yield figures. Waada is a new off-plan launch, so there is no resale history for it yet — and no DLD transaction figures for Waada exist to publish. Any outlook that quotes them is inventing them.",
        ],
      },
    ],
  },
  {
    slug: "gaining-momentum",
    title: "Why Bahria Town Dubai Is Gaining Momentum",
    excerpt: "Five projects, eight residences and a 70/30 plan — why buyers are looking at Waada.",
    date: "06 Nov 2026",
    category: "Insight",
    image: "/images/orig-cascada-exterior-3.jpg",
    imageAlt: "Cascada terraces at sunset — Waada, Bahria Town Dubai",
    sections: [
      {
        heading: "Five projects on sale",
        paragraphs: [
          "Waada launched with five projects. Altura offers Studio to 2-bedroom apartments from AED 460,000, with handover in Q1 2029. Cascada offers 1 to 3-bedroom apartments from AED 1,088,000, handing over from Q4 2028 to Q1 2029. Rayhan 1 offers 3 and 4-bedroom townhouses from AED 2,691,000. Raima offers 4-bedroom semi-detached villas from AED 3,900,000. Raiha offers 6-bedroom standalone villas from AED 5,909,000. A second phase is coming soon.",
        ],
      },
      {
        heading: "The developer",
        paragraphs: [
          "The developer is BT Properties — the Dubai arm of Bahria Town, one of Asia's largest private real estate developers. Waada is its master community in Dubai South: apartments, townhouses and villas in one planned community, rather than a single tower.",
        ],
      },
      {
        heading: "The location doing the work",
        paragraphs: [
          "Momentum is not only about the product. Waada sits in Dubai South's Residential District, around 10 minutes from Al Maktoum International Airport and 15 minutes from Expo City Dubai, connected by Sheikh Mohammed bin Zayed Road, Emirates Road and Expo Road. The Residential District is also served by a public bus route to Expo Metro Station.",
        ],
      },
    ],
  },
  {
    slug: "payment-plan-guide",
    title: "Payment Plan Guide for Investors",
    excerpt: "The 70/30 plan, stage by stage — what you pay, when, and what sits outside it.",
    date: "02 Nov 2026",
    category: "Guide",
    image: "/images/orig-altura-tower-2.jpg",
    imageAlt: "Altura tower at Waada — Bahria Town Dubai",
    sections: [
      {
        heading: "The 70/30 plan",
        paragraphs: [
          "Every Waada residence is sold on the same 70/30 payment plan: 10% on booking, 55% during construction, 5% on handover, and 30% post-handover over two years. The plan is the same across Altura, Cascada, Rayhan 1, Raima and Raiha.",
          "The post-handover portion is the part that matters most for investors: almost a third of the price is paid after you receive the keys, spread over two years.",
        ],
      },
      {
        heading: "What it looks like per project",
        paragraphs: [
          "On the starting price, 10% at booking is AED 46,000 for a Studio at Altura, AED 108,800 for a 1-bedroom apartment at Cascada, AED 269,100 for a 3-bedroom townhouse at Rayhan 1, AED 390,000 for a 4-bedroom villa at Raima, and AED 590,900 for a 6-bedroom villa at Raiha.",
          "Handover dates differ by project: Rayhan 1, Raima and Raiha hand over in Q4 2028, Altura in Q1 2029, and Cascada from Q4 2028 to Q1 2029.",
        ],
      },
      {
        heading: "What is not in the plan",
        paragraphs: [
          "The 4% Dubai Land Department fee is separate from the payment plan. Instalments can also vary by building and release, so the schedule for a specific unit is confirmed at booking. Ask the team for the latest payment schedule before you decide — prices, availability and plans are subject to change.",
        ],
      },
    ],
  },
  {
    slug: "dubai-market-update-q4-2026",
    title: "Dubai Real Estate Market Update – Q4 2026",
    excerpt: "Dubai South in Q4 2026 — what changed around Waada, and what to watch next.",
    date: "03 Oct 2026",
    category: "Market Update",
    image: "/images/orig-waada-aerial-masterplan.jpg",
    imageAlt: "Aerial masterplan of the Waada community — Bahria Town Dubai",
    sections: [
      {
        heading: "A note on this update",
        paragraphs: [
          "This update covers Dubai South and Waada — the city and the community — rather than city-wide transaction figures. We publish only figures we can verify against a named source, and no DLD figures for Waada exist yet: it is a new off-plan launch with no resale history.",
        ],
      },
      {
        heading: "Dubai South in Q4 2026",
        paragraphs: [
          "Dubai South remains a city under construction: 145 sq km around Al Maktoum International Airport, planned for around one million residents and 500,000 jobs. The Residential District — home to The Pulse, South Bay, Hayat, South Living and South Square — keeps growing, served by a public bus route to Expo Metro Station, with the long-term transport network strengthening as the airport and surrounding infrastructure expand.",
        ],
      },
      {
        heading: "Waada: what's on sale",
        paragraphs: [
          "Five projects are on sale — Altura, Cascada, Rayhan 1, Raima and Raiha — eight residences from a Studio at AED 460,000 to a 6-bedroom villa at AED 5,909,000, all on the 70/30 plan, with handover from Q4 2028. A second phase is announced as coming soon, with no prices or plans published yet.",
        ],
      },
      {
        heading: "What to watch",
        paragraphs: [
          "Three things to watch next: the Waada Phase 2 announcement, construction progress toward the Q4 2028 handovers, and the airport expansion that anchors the whole Dubai South plan. Each one changes the picture more than any quarterly transaction count.",
        ],
      },
    ],
  },
  {
    slug: "community-vision",
    title: "Community Vision & Development Plans",
    excerpt: "A 145 sq km city built around an airport — and where Waada sits inside it.",
    date: "23 Oct 2026",
    category: "Insight",
    image: "/images/orig-waada-masterplan-plan.jpg",
    imageAlt: "Waada 2D masterplan — Bahria Town Dubai",
    sections: [
      {
        heading: "The plan",
        paragraphs: [
          "The Dubai South master plan spans approximately 145 sq km and is structured as an integrated city rather than a conventional residential community. Al Maktoum International Airport forms the central infrastructure anchor, surrounded by dedicated residential, aviation, logistics, commercial, business and golf districts. E311 Sheikh Mohammed bin Zayed Road runs along the north of the city; E611 Emirates Road along the south.",
        ],
      },
      {
        heading: "Waada's place in it",
        paragraphs: [
          "Waada by BT Properties is in the Residential District — the eastern edge of the plan, beside Expo City Dubai. It is a master community of apartments, townhouses and villas: Altura and Cascada (apartments), Rayhan 1 (townhouses), Raima and Raiha (villas), with a second phase coming soon.",
        ],
      },
      {
        heading: "A 15-minute city",
        paragraphs: [
          "Waada is planned as a 15-minute city: an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel with serviced apartments, a community cultural centre, parks and linear parks, walking and cycling paths, sports courts, the BT Eiffel Tower and dancing fountain, and 150,000+ m² of green space — delivered in phases.",
        ],
      },
    ],
  },
  {
    slug: "top-5-reasons",
    title: "Top 5 Reasons to Invest in Bahria Town",
    excerpt: "Five reasons buyers give for choosing Waada — each one checkable.",
    date: "18 Oct 2026",
    category: "Guide",
    image: "/images/orig-waada-community-pool.jpg",
    imageAlt: "Community pool at Waada — Bahria Town Dubai",
    sections: [
      {
        heading: "1. An entry point from AED 460,000",
        paragraphs: [
          "A Studio at Altura starts at AED 460,000 — the lowest entry point in the community — with 1-bedroom apartments from AED 847,000 and 2-bedroom apartments from AED 1,220,000. The full range runs to a 6-bedroom standalone villa at AED 5,909,000.",
        ],
      },
      {
        heading: "2. The 70/30 payment plan",
        paragraphs: [
          "10% on booking, 55% during construction, 5% on handover and 30% post-handover over two years. The post-handover portion — nearly a third of the price, paid after you receive the keys — is the plan's real advantage for investors.",
        ],
      },
      {
        heading: "3. Location: airport 10 minutes away",
        paragraphs: [
          "Waada is around 10 minutes from Al Maktoum International Airport, 15 minutes from Expo City Dubai, 25–30 minutes from Dubai Marina and 35–40 minutes from Downtown Dubai. The Residential District is also served by a public bus route to Expo Metro Station.",
        ],
      },
      {
        heading: "4. A complete community, not a single tower",
        paragraphs: [
          "Twelve amenities are planned — an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel, a cultural centre, parks and linear parks, walking and cycling paths, sports courts, the Eiffel Tower and dancing fountain, and 150,000+ m² of green space.",
        ],
      },
      {
        heading: "5. A developer with scale",
        paragraphs: [
          "BT Properties is the Dubai arm of Bahria Town, one of Asia's largest private real estate developers, bringing its master-planning experience to Dubai South. Handover for Waada's first phase runs from Q4 2028.",
        ],
      },
    ],
  },
  {
    slug: "lifestyle-amenities",
    title: "Lifestyle & Amenities at Bahria Town Dubai",
    excerpt: "Twelve amenities, 150,000+ m² of green space and a 15-minute city.",
    date: "13 Oct 2026",
    category: "Lifestyle",
    image: "/images/orig-waada-park-stream.jpg",
    imageAlt: "Park and stream at Waada — Bahria Town Dubai",
    sections: [
      {
        heading: "The twelve amenities",
        paragraphs: [
          "Waada is planned as a 15-minute city, with its facilities delivered in phases: an international school; nursery and kindergartens; a hospital; a community mosque; retail centres; a 5-star hotel with serviced apartments; a community cultural centre; parks and linear parks; 10+ km of walking and cycling paths; sports courts; the BT Eiffel Tower and dancing fountain; and 150,000+ m² of green space.",
        ],
      },
      {
        heading: "Inside the buildings",
        paragraphs: [
          "Altura's residents get a family pool, a kids' pool, a kids' play area, a multi-use games area, a landscaped lawn, a lounge area, a gym and a padel court. Cascada's residents get an adult pool, a kids' pool, a kids' play area, an outdoor lounge, a lawn with cabanas, a fitness centre and a dancing fountain in the inner yard.",
        ],
      },
      {
        heading: "Green space and movement",
        paragraphs: [
          "The community's green space — 150,000+ m² of it — is threaded through the plan as parks and linear parks, with walking and cycling paths connecting homes to the retail centres, the cultural centre and the community mosque. The Eiffel Tower and dancing fountain sit at the heart of the community as its landmark.",
        ],
      },
    ],
  },
];
