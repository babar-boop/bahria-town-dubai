/* Shared site data — used by the home page, the About page and the
   lead form, so prices, projects and FAQs stay identical everywhere. */

/* All Waada / Bahria Town Dubai projects, checked 18 Nov 2026 against the
   official BT Properties site (waada.btproperties.ae), Bayut, Property
   Finder and broker listings. `cards` maps each project to its residences
   in PRICE_CARDS on the home page. Handovers are anticipated dates. */
export const PROJECTS = [
  {
    key: "waada",
    name: "Waada — Master Community",
    desc: "All residences · Dubai South Golf District",
    type: "Master Community",
    from: "From AED 460,000",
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
    key: "cascada",
    name: "Cascada",
    desc: "Terraced Sky Residences · G+16 · 1, 2 & 3 BR",
    type: "Apartments",
    from: "From AED 1,088,000",
    handover: "Q4 2028 – Q1 2029",
    cards: [1, 2, 3],
  },
  {
    key: "rayhan",
    name: "Rayhan 1",
    desc: "Townhome District · 3 & 4 BR townhouses",
    type: "Townhouses",
    from: "From AED 2,691,000",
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
    desc: "6 Bedroom Standalone Villas",
    type: "Villas",
    from: "From AED 5,909,000",
    handover: "Q4 2028",
    cards: [7],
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
export const PRICE_CARDS = [
  { img: "/images/orig-altura-living.jpg", title: "Studio Apartment", size: "400 – 442 SQ FT", price: "From AED 460,000", type: "Apartment", handover: "Q1 2029", priceAed: 460000, sizeSqft: 421 },
  { img: "/images/orig-altura-tower-2.jpg", title: "1 Bedroom Apartment", size: "752 SQ FT", price: "From AED 847,000", type: "Apartment", handover: "Q1 2029", priceAed: 847000, sizeSqft: 752 },
  { img: "/images/orig-cascada-living.jpg", title: "2 Bedroom Apartment", size: "1,109 SQ FT", price: "From AED 1,220,000", type: "Apartment", handover: "Q1 2029", priceAed: 1220000, sizeSqft: 1109 },
  { img: "/images/orig-cascada-bedroom.jpg", title: "3 Bedroom Apartment", size: "1,539 SQ FT", price: "From AED 1,655,000", type: "Apartment", handover: "Q4 2028 – Q1 2029", priceAed: 1655000, sizeSqft: 1539 },
  { img: "/images/orig-rayhan-th-3br.jpg", title: "3 Bedroom Townhouse", size: "1,862 SQ FT", price: "From AED 2,691,000", type: "Townhouse", handover: "Q4 2028", priceAed: 2691000, sizeSqft: 1862 },
  { img: "/images/orig-waada-park-stream.jpg", title: "4 Bedroom Townhouse", size: "2,605 SQ FT", price: "From AED 3,063,000", type: "Townhouse", handover: "Q4 2028", priceAed: 3063000, sizeSqft: 2605 },
  { img: "/images/orig-raima-villa-4br.jpg", title: "4 Bedroom Villa", size: "3,606 SQ FT", price: "From AED 3,900,000", type: "Villa", handover: "Q4 2028", priceAed: 3900000, sizeSqft: 3606 },
  { img: "/images/orig-raiha-villa-6br.jpg", title: "6 Bedroom Villa", size: "4,564 SQ FT", price: "From AED 5,909,000", type: "Villa", handover: "Q4 2028", priceAed: 5909000, sizeSqft: 4564 },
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
  { name: "Altura", desc: "Signature Residential Towers" },
  { name: "Cascada", desc: "Terraced Sky Residences" },
  { name: "Rayhan", desc: "Townhome District" },
  { name: "Raiha", desc: "4 & 6 Bedroom Villas" },
];

/* The real Waada 70/30 payment plan (verified 18 Nov 2026): 10% booking,
   55% during construction, 5% on handover, 30% post-handover over 2 years.
   Same 4 stages as the home page's Payment Plan section. */
export const PAYMENT_PLAN_7030 = [
  { dot: "bg-gold", title: "On booking", sub: "10% down payment · 10% paid", pct: "10 %", pill: "bg-gold text-white", tag: "On Booking" },
  { dot: "bg-ink", title: "During construction", sub: "Paid in stages · 65% paid before handover", pct: "55 %", pill: "bg-ink text-white", tag: "During construction" },
  { dot: "bg-stone-400", title: "On handover", sub: "When you receive the keys · 70% paid", pct: "5 %", pill: "bg-stone-400 text-white", tag: "On Handover" },
  { dot: "bg-gold-dark", title: "Post-handover · 2 years", sub: "30% over 2 years after completion · 100% paid", pct: "30 %", pill: "bg-gold-dark text-white", tag: "Post-Handover" },
];

/* Where each Projects dropdown item goes — every item opens its detail
   page (Babar, 18 Nov 2026). Waada master community → /community. */
export const PROJECT_DETAIL_URL: Record<string, string> = {
  waada: "/community",
  altura: "/properties/altura",
  cascada: "/properties/cascada",
  rayhan: "/properties/rayhan",
  raima: "/properties/raima",
  raiha: "/properties/raiha",
  phase2: "/properties/phase-2",
};

/* Community page sale cards: which detail page each PRICE_CARDS index
   opens (View Project). Indexes match PRICE_CARDS order. */
export const CARD_DETAIL_URL = [
  "/properties/altura",
  "/properties/altura",
  "/properties/altura",
  "/properties/cascada",
  "/properties/rayhan",
  "/properties/rayhan",
  "/properties/raima",
  "/properties/raiha",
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
   Altura is apartment towers (Studio–2 BR, 400–1,109 sq ft, handover
   Q1 2029) on the verified 70/30 plan. Its hero/thumbs are Altura's own
   official renders; the PDF's hero was a villa render. */
export const PROPERTY_DETAILS: Record<
  string,
  {
    slug: string;
    name: string;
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
    floorPlans: { name: string; img: string; size: string; price: string }[];
    paymentPlan?: "7030" | "soon";
  }
> = {
  altura: {
    slug: "altura",
    name: "Altura at Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "Studio–2 Beds",
    size: "400–1,109 sq ft",
    type: "Apartment",
    handover: "Q1 2029",
    from: "From AED 460,000",
    hero: "/images/orig-altura-tower-2.jpg",
    gallery: [
      { img: "/images/orig-altura-living.jpg", alt: "Altura apartment living room" },
      { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom at Waada" },
      { img: "/images/orig-altura-kitchen.jpg", alt: "Altura apartment kitchen" },
      { img: "/images/orig-altura-lobby.jpg", alt: "Altura lobby" },
    ],
    overview:
      "BT Dubai South is the new master community that's quickly becoming the favourite option for buyers looking for great value and a family-friendly community. Developed by Bahria at is a self-sufficient community with a vast range of lifestyle amenities, educational options, healthcare services, and retail outlets.",
    features: [
      "Modern architectural design",
      "Spacious living & dining areas",
      "Private terrace and balcony",
      "Family friendly community",
      "Access to pools, parks and clubhouse",
    ],
    featuresImg: "/images/orig-altura-tower-3.jpg",
    floorPlans: [
      { name: "Studio Apartment", img: "/images/orig-altura-living.jpg", size: "400–442 sq ft", price: "From AED 460,000" },
      { name: "1 Bedroom Apartment", img: "/images/orig-bedroom-master.jpg", size: "752 sq ft", price: "From AED 847,000" },
      { name: "2 Bedroom Apartment", img: "/images/orig-altura-kitchen.jpg", size: "1,109 sq ft", price: "From AED 1,220,000" },
    ],
  },
  cascada: {
    slug: "cascada",
    name: "Cascada at Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "1–3 Beds",
    size: "752–1,539 sq ft",
    type: "Apartment",
    handover: "Q4 2028 – Q1 2029",
    from: "From AED 1,088,000",
    hero: "/images/orig-cascada-exterior-3.jpg",
    gallery: [
      { img: "/images/orig-cascada-living.jpg", alt: "Cascada apartment living room" },
      { img: "/images/orig-cascada-bedroom.jpg", alt: "Cascada bedroom" },
      { img: "/images/orig-cascada-dining.jpg", alt: "Cascada dining area" },
      { img: "/images/orig-cascada-kitchen.jpg", alt: "Cascada kitchen" },
    ],
    overview:
      "BT Dubai South is the new master community that's quickly becoming the favourite option for buyers looking for great value and a family-friendly community. Developed by Bahria at is a self-sufficient community with a vast range of lifestyle amenities, educational options, healthcare services, and retail outlets.",
    features: [
      "Terraced sky residences",
      "Dancing fountain in the inner yard",
      "Adult & kids' pools",
      "Fitness centre & outdoor lounge",
      "Lawn with cabanas",
    ],
    featuresImg: "/images/orig-cascada-fountain.jpg",
    floorPlans: [
      { name: "1 Bedroom Apartment", img: "/images/orig-cascada-bedroom.jpg", size: "752 sq ft", price: "From AED 1,088,000" },
      { name: "2 Bedroom Apartment", img: "/images/orig-cascada-living.jpg", size: "1,109 sq ft", price: "From AED 1,220,000" },
      { name: "3 Bedroom Apartment", img: "/images/orig-cascada-dining.jpg", size: "1,539 sq ft", price: "From AED 1,655,000" },
    ],
  },
  rayhan: {
    slug: "rayhan",
    name: "Rayhan 1 at Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "3–4 Beds",
    size: "1,862–2,605 sq ft",
    type: "Townhouse",
    handover: "Q4 2028",
    from: "From AED 2,691,000",
    hero: "/images/orig-waada-park-stream.jpg",
    gallery: [
      { img: "/images/orig-rayhan-th-3br.jpg", alt: "Rayhan 3 bedroom townhouse" },
      { img: "/images/orig-rayhan-th-10.jpg", alt: "Rayhan townhouse living room" },
      { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom at Waada" },
      { img: "/images/orig-cascada-dining.jpg", alt: "Dining area at Waada" },
    ],
    overview:
      "BT Dubai South is the new master community that's quickly becoming the favourite option for buyers looking for great value and a family-friendly community. Developed by Bahria at is a self-sufficient community with a vast range of lifestyle amenities, educational options, healthcare services, and retail outlets.",
    features: [
      "Townhome district",
      "Private garden and terrace",
      "Water canal views",
      "Family friendly community",
      "Access to parks, lakes and clubhouse",
    ],
    featuresImg: "/images/orig-rayhan-th-3br.jpg",
    floorPlans: [
      { name: "3 Bedroom Townhouse", img: "/images/orig-rayhan-th-3br.jpg", size: "1,862 sq ft", price: "From AED 2,691,000" },
      { name: "4 Bedroom Townhouse", img: "/images/orig-waada-park-stream.jpg", size: "2,605 sq ft", price: "From AED 3,063,000" },
    ],
  },
  raima: {
    slug: "raima",
    name: "Raima at Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "4 Beds",
    size: "3,606 sq ft",
    type: "Villa",
    handover: "Q4 2028",
    from: "From AED 3,900,000",
    hero: "/images/orig-raima-villa-4br.jpg",
    gallery: [
      { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom at Waada" },
      { img: "/images/orig-cascada-bedroom.jpg", alt: "Bedroom at Waada" },
      { img: "/images/orig-cascada-dining.jpg", alt: "Dining area at Waada" },
      { img: "/images/orig-cascada-kitchen.jpg", alt: "Kitchen at Waada" },
    ],
    overview:
      "BT Dubai South is the new master community that's quickly becoming the favourite option for buyers looking for great value and a family-friendly community. Developed by Bahria at is a self-sufficient community with a vast range of lifestyle amenities, educational options, healthcare services, and retail outlets.",
    features: [
      "Semi-detached 4 bedroom villas",
      "Private garden and terrace",
      "Spacious living & dining areas",
      "Family friendly community",
      "Access to pools, parks and clubhouse",
    ],
    featuresImg: "/images/about-villa-dusk.jpg",
    floorPlans: [
      { name: "4 Bedroom Villa", img: "/images/orig-raima-villa-4br.jpg", size: "3,606 sq ft", price: "From AED 3,900,000" },
    ],
  },
  raiha: {
    slug: "raiha",
    name: "Raiha at Waada",
    location: "Waada, Dubai South · by BT Properties",
    status: "OFF-PLAN",
    beds: "6 Beds",
    size: "4,564 sq ft",
    type: "Villa",
    handover: "Q4 2028",
    from: "From AED 5,909,000",
    hero: "/images/orig-raiha-villa-6br.jpg",
    gallery: [
      { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom at Waada" },
      { img: "/images/orig-cascada-bedroom.jpg", alt: "Bedroom at Waada" },
      { img: "/images/orig-cascada-dining.jpg", alt: "Dining area at Waada" },
      { img: "/images/orig-cascada-kitchen.jpg", alt: "Kitchen at Waada" },
    ],
    overview:
      "BT Dubai South is the new master community that's quickly becoming the favourite option for buyers looking for great value and a family-friendly community. Developed by Bahria at is a self-sufficient community with a vast range of lifestyle amenities, educational options, healthcare services, and retail outlets.",
    features: [
      "Standalone 6 bedroom villas",
      "Private garden and terrace",
      "Spacious living & dining areas",
      "Family friendly community",
      "Access to pools, parks and clubhouse",
    ],
    featuresImg: "/images/about-villa-front.jpg",
    floorPlans: [
      { name: "6 Bedroom Villa", img: "/images/orig-raiha-villa-6br.jpg", size: "4,564 sq ft", price: "From AED 5,909,000" },
    ],
  },
  "phase-2": {
    slug: "phase-2",
    name: "Waada Phase 2",
    location: "Waada, Dubai South · by BT Properties",
    status: "COMING SOON",
    beds: "",
    size: "",
    type: "",
    handover: "",
    from: "Announcing soon",
    hero: "/images/orig-waada-aerial-masterplan.jpg",
    gallery: [
      { img: "/images/orig-waada-community-pool.jpg", alt: "Waada community pool" },
      { img: "/images/orig-bedroom-master.jpg", alt: "Master bedroom at Waada" },
      { img: "/images/orig-cascada-bedroom.jpg", alt: "Bedroom at Waada" },
      { img: "/images/orig-cascada-dining.jpg", alt: "Dining area at Waada" },
    ],
    overview:
      "BT Dubai South is the new master community that's quickly becoming the favourite option for buyers looking for great value and a family-friendly community. Developed by Bahria at is a self-sufficient community with a vast range of lifestyle amenities, educational options, healthcare services, and retail outlets.",
    features: [
      "Master-planned community",
      "Schools, healthcare & retail within walking distance",
      "150,000+ m² green space",
      "Family friendly community",
      "Eiffel Tower & dancing fountain",
    ],
    featuresImg: "/images/orig-waada-community-pool.jpg",
    floorPlans: [],
    paymentPlan: "soon",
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
