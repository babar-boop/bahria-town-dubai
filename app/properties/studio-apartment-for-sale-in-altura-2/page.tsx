import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  ALTURA_2_AMENITIES,
  ALTURA_2_NEARBY_PLACES,
  buildAltura2Faqs,
  buildAltura2Gallery,
} from "../../lib/altura2ListingData";

const STUDIO_ALTURA_2_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "Studio Apartment in Altura 2",
  h1: "Studio Apartment for Sale in Altura 2 at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q1 2029 · Payment plan 10/60/30 post-handover",
  priceText: "Sold Out",
  priceSubline: "Studio · Size Update soon · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "Studio Apartment for Sale in Altura 2 at Waada, Dubai South",
  gallery: buildAltura2Gallery("Studio Apartment", "/BT/altura 2/original (12).webp"),
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "Studio" },
    { icon: "size", label: "Size", value: "Update soon" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q1 2029" },
    { icon: "location", label: "Location", value: "Altura 2 at Waada · Dubai South" },
  ],
  descEyebrow: "Altura 2 at Waada · Dubai South",
  descHeading: "Studio Apartment for Sale in Altura 2 at Waada, Dubai South",
  descParagraphs: [
    "Studio Apartment for Sale in Altura 2 at Waada, Dubai South is a studio apartment in Altura 2 at Waada, the second phase of the Altura development in Waada, Dubai South, by BT Properties. Handover is planned for Q1 2029, with only 10% down payment on booking. Studios in Altura 2 are sold out, and the exact studio size is still to be announced on the project page, so no studio size is given here. Prices in Altura 2 start from AED 899,000 for the project. That is the starting price for the project, not a price for this sold out studio. The building has a clean geometric design, large windows with natural light, and 24/7 security and power backup, for a safe and comfortable home.",
    "The studio is the compact option in Altura 2. It is planned with an efficient layout and quality finishes, so the space is easy to use and easy to maintain. There is no separate bedroom, so the living and sleeping space stays open in one practical area. This studio suits a single professional, a couple, or a first-time buyer who wants a small modern home in a master-planned community. If you need a separate bedroom, please see the 1-bedroom and 2-bedroom apartments in Altura 2, which are available on request.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use a swimming pool and infinity pool, a kids' pool and kids' play area, a gymnasium and fitness center, a spa and sauna, a yoga court and a sports court. There are also jogging and cycling trails, a landscaped garden, a multi-purpose lounge and club house, a supermarket and retail outlets, restaurants and dining outlets, a health care center and indoor parking. Altura 2 sits inside the Waada master community, which is planned with open spaces, green areas and walkable routes, so daily needs and leisure spaces are close to home.",
    "Altura 2 is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 7 minutes away, Expo City Dubai is around 10 minutes away, Dubai Marina is around 25-30 minutes away, Palm Jumeirah is around 30-35 minutes away and Downtown Dubai is around 35-40 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% post-handover, paid over 24 months after handover, with a 4% government fee payable separately. Please request the detailed studio floor plan when it is released, as layouts and sizes can vary by unit and release. If a studio is released again, or a resale unit is offered to you, please confirm its availability, its exact size and its exact price in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: ALTURA_2_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Altura 2 at Waada:",
  nearbyPlaces: ALTURA_2_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Altura 2 studio apartment status, payment milestones, ownership, and handover timelines.",
  faqs: buildAltura2Faqs({
    faq3: {
      q: "3. What is the size of the studio apartment in Altura 2?",
      a: "The studio size is not yet announced on the project page and is shown as Update soon. Apartments in Altura 2 as a whole run from 745 to 1,252 sq ft. Request the detailed floor plan for the exact studio layout when it is released.",
    },
    faq6: {
      q: "6. What is the price of a studio apartment in Altura 2 at Waada?",
      a: "Studios in Altura 2 are sold out, so there is no studio price to book today. Prices in Altura 2 start from AED 899,000 for the project. Prices for available 1-bedroom and 2-bedroom apartments are provided on request.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the detailed studio floor plan when it is released and to ask about available 1-bedroom and 2-bedroom apartments in Altura 2.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "Studio Apartment in Altura 2 Listing Alerts",
  alertFormName: "Studio in Altura 2 Alerts Modal",
  faqBgImg: "/BT/altura 2/original.webp",
  faqBgAlt: "Altura 2 at Waada FAQs background",
};

export default function StudioApartmentAltura2Page() {
  return <PropertyListingClient config={STUDIO_ALTURA_2_CONFIG} />;
}

