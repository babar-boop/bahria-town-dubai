import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  RAIHA_AMENITIES,
  RAIHA_NEARBY_PLACES,
  buildRaihaFaqs,
  buildRaihaGallery,
} from "../../lib/raihaListingData";

const FOUR_BED_RAIHA_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "4BR Villa in Raiha",
  categoryHref: "/villas",
  categoryLabel: "Villas",
  relatedType: "Villa",
  h1: "4 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q4 2028 · Payment plan 10/60/30 on handover",
  priceText: "Ask For Price",
  priceSubline: "4 Bedrooms · From 3,638 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "4 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South",
  gallery: buildRaihaGallery("4 Bedroom Villa", "/BT/raiha villas/original (2).webp"),
  details: [
    { icon: "type", label: "Property Type", value: "Villa" },
    { icon: "beds", label: "Bedrooms", value: "4" },
    { icon: "size", label: "Size", value: "From 3,638 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q4 2028" },
    { icon: "location", label: "Location", value: "Raiha Villas at Waada · Dubai South" },
  ],
  descEyebrow: "Raiha Villas at Waada · Dubai South",
  descHeading: "4 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South",
  descParagraphs: [
    "4 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South is a 4 bedroom villa, sized from 3,638 sq ft, in Raiha Villas at Waada, an off-plan villa-only enclave in Waada, Dubai South, by BT Properties. Handover is planned for Q4 2028. The floor plan card shows Ask For Price. The project price starts from AED 4,900,000 for a 4-bedroom villa, which is the entry point into the project. These are semi-detached villas in the Raiha cluster of Waada.",
    "The layout is made for family life. These 4-bedroom homes give a family four bedrooms for parents, children or guests, with living and dining space for daily use. There is room to eat together, to rest, and to welcome guests, so the home feels open in the day and private at night. This villa suits a family that needs four bedrooms every day, or a buyer who wants a full villa in Dubai South. Please request the detailed floor plan for this layout before you decide, as layout details are shared on request.",
  ],
  descExpandedParagraphs: [
    "Outside the villa, residents can use a gym and fitness area, a basketball court, a football pitch, jogging and cycling tracks, a children's pool, a BBQ area, an entertainment room, a business center and a healthcare center. A mosque and a school are within the wider Waada community. The Raiha cluster is near Waada Retail Centre, Waada Central Park, and a school and hospital within the community, so daily needs are close by.",
    "Raiha Villas is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% on handover, with a 4% government fee payable separately. This is an on-handover plan: the last 30% is due on handover, not after handover. Please confirm the exact price, payment schedule and handover date for your selected unit in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: RAIHA_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Raiha Villas at Waada:",
  nearbyPlaces: RAIHA_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Raiha 4-bedroom semi-detached villa specifications, project price from AED 4,900,000, payment milestones, and handover timelines.",
  faqs: buildRaihaFaqs({
    faq3: {
      q: "3. What is the size of the 4-bedroom villa in Raiha Villas?",
      a: "4-bedroom villas at Raiha Villas start from 3,638 sq ft. They are semi-detached villas in the Raiha cluster of Waada.",
    },
    faq6: {
      q: "6. What is the price of a 4-bedroom villa in Raiha Villas at Waada?",
      a: "The floor plan card shows Ask For Price. The project price starts from AED 4,900,000 for a 4-bedroom villa. Confirm the exact price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the current price for your exact 4-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Villa",
  alertKeyRequirement: "4 Bedroom Villa in Raiha Villas Listing Alerts",
  alertFormName: "4 Bedroom Villa in Raiha Alerts Modal",
  faqBgImg: "/BT/raiha villas/original (8).webp",
  faqBgAlt: "Raiha Villas at Waada FAQs background",
};

export default function FourBedroomVillaRaihaPage() {
  return <PropertyListingClient config={FOUR_BED_RAIHA_CONFIG} />;
}

