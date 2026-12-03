import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";

const RAIMA_FAQS = [
  {
    q: "1. What is Raima at Waada?",
    a: "Raima at Waada is an off-plan villa project in Waada, Dubai South, by BT Properties, offering semi-detached 4-bedroom villas with a private garden and terrace.",
  },
  {
    q: "2. Where is Raima at Waada located?",
    a: "In Waada, Dubai South, inside the Waada master community, close to Al Maktoum International Airport and Expo City Dubai.",
  },
  {
    q: "3. What is the size of the 4-bedroom villa in Raima?",
    a: "The 4-bedroom semi-detached villa at Raima is sized at 3,606 sq ft, with spacious living and dining areas, a private garden and a terrace.",
  },
  {
    q: "4. When is the handover date for Raima at Waada?",
    a: "Handover is planned for Q4 2028. Exact completion dates are confirmed in writing with BT Properties at booking.",
  },
  {
    q: "5. What is the payment plan for Raima at Waada?",
    a: "10% on booking, 55% during construction, 5% on handover and 30% post-handover over 2 years. A 4% DLD registration fee applies separately. Instalments can vary by release, so confirm in writing which plan applies to your unit.",
  },
  {
    q: "6. What is the price of a 4-bedroom villa in Raima at Waada?",
    a: "The floor plan card shows Ask For Price. Prices are not published publicly and are shared per release on request for the 4-bedroom semi-detached villa of 3,606 sq ft. Contact the BT Properties sales team for the current price list and availability, and confirm the exact price in writing before booking.",
  },
  {
    q: "7. What types of villas are available at Raima at Waada?",
    a: "Raima offers one villa type in this off-plan project: 4-bedroom semi-detached villas of 3,606 sq ft, with a private garden and terrace.",
  },
  {
    q: "8. What amenities are available in Raima at Waada?",
    a: "The wider Waada community offers an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel, a cultural centre, parks and linear parks, walking and cycling paths, sports courts, the Eiffel Tower and fountain, and more than 150,000 sq.m. of green space, with access to pools, parks and a clubhouse.",
  },
  {
    q: "9. Who is the developer of Raima at Waada?",
    a: "Raima is by BT Properties, the developer of the Waada master community in Dubai South.",
  },
  {
    q: "10. How far is Raima at Waada from key locations?",
    a: "Al Maktoum International Airport around 10 minutes, Expo City Dubai around 15 minutes, Dubai Marina around 25 minutes, Palm Jumeirah around 30 minutes, and Downtown Dubai around 35 minutes.",
  },
];

const RAIMA_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "4BR Villa in Raima",
  categoryHref: "/villas",
  categoryLabel: "Villas",
  relatedType: "Villa",
  h1: "4 Bedroom Villa for Sale in Raima at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q4 2028 · Payment plan 10/55/5/30",
  priceText: "Ask For Price",
  priceSubline: "4 Bedrooms · 3,606 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "4 Bedroom Villa for Sale in Raima at Waada, Dubai South",
  gallery: [
    {
      img: "/BT/raima/1784016077_9297_raima-by-bt-properties-villas.jpg",
      alt: "4 Bedroom Semi-Detached Villa Exterior — Raima at Waada",
    },
    {
      img: "/BT/raima/1784016077_7904_raima-by-bt-properties-villas-img1.jpg",
      alt: "4 Bedroom Villa Double-Height Living & Dining — Raima at Waada",
    },
    {
      img: "/BT/raima/1784016077_6454_raima-by-bt-properties-villas-img2.jpg",
      alt: "4 Bedroom Villa Master Bedroom & Terrace — Raima at Waada",
    },
    {
      img: "/BT/raima/1784016077_1371_raima-by-bt-properties-villas-img3.jpg",
      alt: "4 Bedroom Villa Modern Fitted Kitchen — Raima at Waada",
    },
    {
      img: "/BT/raima/1784016077_4659_raima-by-bt-properties-villas-img4.jpg",
      alt: "4 Bedroom Villa Travertine Bathroom — Raima at Waada",
    },
    {
      img: "/BT/raima/1784016077_5762_raima-by-bt-properties-villas-img5.jpg",
      alt: "4 Bedroom Villa Private Garden & Terrace — Raima at Waada",
    },
    {
      img: "/BT/raima/1784016077_6686_raima-by-bt-properties-villas-img6.jpg",
      alt: "4 Bedroom Villa Cluster Streetscape — Raima at Waada",
    },
  ],
  details: [
    { icon: "type", label: "Property Type", value: "Villa" },
    { icon: "beds", label: "Bedrooms", value: "4" },
    { icon: "size", label: "Size", value: "3,606 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q4 2028" },
    { icon: "location", label: "Location", value: "Raima at Waada · Dubai South" },
  ],
  descEyebrow: "Raima at Waada · Dubai South",
  descHeading: "4 Bedroom Villa for Sale in Raima at Waada, Dubai South",
  descParagraphs: [
    "4 Bedroom Villa for Sale in Raima at Waada, Dubai South is a 4 bedroom semi-detached villa, sized at 3,606 sq ft, in Raima at Waada, an off-plan villa project in Waada, Dubai South, by BT Properties. Handover is planned for Q4 2028. The floor plan card shows Ask For Price, because prices for Raima are not published publicly and are shared per release on request. Each villa comes with a private garden and a terrace, with spacious living and dining areas designed for family life.",
    "The layout is made for a family that needs space every day. There are four bedrooms for parents, children and guests, and open living and dining areas where the family can eat, relax and spend time together. The private garden gives children a safe outdoor space at home and gives the family a place for sitting outside, and the terrace adds more open space to the villa. This villa suits a growing family, a larger family that wants a semi-detached home instead of an apartment, or a long-term investor looking for a 4-bedroom villa in Dubai South. Please request the detailed floor plan for this villa before you decide.",
  ],
  descExpandedParagraphs: [
    "Outside the villa, residents have access to the facilities of the wider Waada master community. These include an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel and a cultural centre, with parks and linear parks, walking and cycling paths, sports courts, the Eiffel Tower and fountain, and more than 150,000 sq.m. of green space. Raima residents also have access to pools, parks and a clubhouse. These facilities serve the wider Waada community and are shared across all districts, rather than being located inside the Raima cluster alone, so daily needs are close to home.",
    "Raima is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic. Raima sits in the villa district of Waada, alongside the Altura and Cascada apartment districts and the Rayhan townhouse district.",
    "The payment plan is 10% on booking, 55% during construction, 5% on handover and 30% post-handover over 2 years, with a 4% DLD registration fee payable separately. This plan is different from a simple 10/60/30 plan: only 5% is due on handover, and the last 30% is paid over the 2 years after handover. The villa size is 3,606 sq ft, as shown on the floor plan card. Please confirm the exact price, payment schedule and handover date for your selected villa in writing with the BT Properties sales team before you pay anything.",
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
    { name: "150,000+ sq.m. of green space", icon: "green" },
    { name: "Pools, parks and clubhouse access for residents", icon: "pool" },
  ],
  amenitiesIntro:
    "These facilities serve the wider Waada master community and are shared across all districts, rather than being located inside the Raima cluster alone:",
  nearbyPlaces: {
    intro:
      "Raima at Waada is in Dubai South. These key places are easy to reach by car. Times are driving times in normal traffic:",
    items: [
      { place: "Al Maktoum International Airport", time: "around 10 minutes" },
      { place: "Expo City Dubai", time: "around 15 minutes" },
      { place: "Dubai Marina", time: "around 25 minutes" },
      { place: "Palm Jumeirah", time: "around 30 minutes" },
      { place: "Downtown Dubai", time: "around 35 minutes" },
    ],
  },
  faqIntro:
    "Find answers to key questions regarding the Raima 4-bedroom semi-detached villa specifications, pricing on request, 10/55/5/30 payment milestones, and handover timelines.",
  faqs: RAIMA_FAQS,
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the current price for your exact 4-bedroom villa and the detailed floor plan for its layout.",
  alertPropertyType: "Villa",
  alertKeyRequirement: "4 Bedroom Villa in Raima Listing Alerts",
  alertFormName: "4 Bedroom Villa in Raima Alerts Modal",
  faqBgImg: "/BT/raima/1784016077_5762_raima-by-bt-properties-villas-img5.jpg",
  faqBgAlt: "Raima at Waada FAQs background",
};

export default function FourBedroomRaimaPage() {
  return <PropertyListingClient config={RAIMA_CONFIG} />;
}

