import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  RAIHA_AMENITIES,
  RAIHA_NEARBY_PLACES,
  buildRaihaFaqs,
  buildRaihaGallery,
} from "../../lib/raihaListingData";

const SIX_BED_RAIHA_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "6BR Villa in Raiha",
  categoryHref: "/villas",
  categoryLabel: "Villas",
  relatedType: "Villa",
  h1: "6 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q4 2028 · Payment plan 10/60/30 on handover",
  priceText: "Ask For Price",
  priceSubline: "6 Bedrooms · Up to 5,053 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "6 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South",
  gallery: buildRaihaGallery("6 Bedroom Villa", "/BT/raiha villas/original (9).webp"),
  details: [
    { icon: "type", label: "Property Type", value: "Villa" },
    { icon: "beds", label: "Bedrooms", value: "6" },
    { icon: "size", label: "Size", value: "Up to 5,053 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q4 2028" },
    { icon: "location", label: "Location", value: "Raiha Villas at Waada · Dubai South" },
  ],
  descEyebrow: "Raiha Villas at Waada · Dubai South",
  descHeading: "6 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South",
  descParagraphs: [
    "6 Bedroom Villa for Sale in Raiha Villas at Waada, Dubai South is a 6 bedroom villa, sized up to 5,053 sq ft, in Raiha Villas at Waada, an off-plan villa-only enclave in Waada, Dubai South, by BT Properties. Handover is planned for Q4 2028. The floor plan card shows Ask For Price, and 6-bedroom prices are shared with the current price list on request. These are standalone villas in the Raiha cluster of Waada, with a maid's room.",
    "The layout is made for a larger family. These 6-bedroom homes are standalone, which gives them extra privacy and openness, with a maid's room and space for parents, children, guests and work. There is a bedroom for parents, bedrooms for children or guests, and more rooms that can also be used for work or study, with living and dining space that stays open for family time. This villa suits a larger family that needs six bedrooms every day. Please request the detailed floor plan for this layout before you decide, as layout details are shared on request.",
  ],
  descExpandedParagraphs: [
    "Outside the villa, residents can use a gym and fitness area, a basketball court, a football pitch, jogging and cycling tracks, a children's pool, a BBQ area, an entertainment room, a business center and a healthcare center. A mosque and a school are within the wider Waada community. The Raiha cluster is near Waada Retail Centre, Waada Central Park, and a school and hospital within the community, so daily needs are close by.",
    "Raiha Villas is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% on handover, with a 4% government fee payable separately. This is an on-handover plan: the last 30% is due on handover, not after handover. The project price from AED 4,900,000 is for a 4-bedroom villa, so do not take it as the 6-bedroom price. Please confirm the exact price for your selected unit in writing before you pay anything.",
  ],
  amenities: RAIHA_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Raiha Villas at Waada:",
  nearbyPlaces: RAIHA_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Raiha 6-bedroom standalone villa specifications, current price list pricing, payment milestones, and handover timelines.",
  faqs: buildRaihaFaqs({
    faq3: {
      q: "3. What is the size of the 6-bedroom villa in Raiha Villas?",
      a: "6-bedroom villas at Raiha Villas are sized up to 5,053 sq ft. They are standalone villas in the Raiha cluster of Waada, with a maid's room.",
    },
    faq6: {
      q: "6. What is the price of a 6-bedroom villa in Raiha Villas at Waada?",
      a: "The floor plan card shows Ask For Price. Six-bedroom prices are shared with the current price list on request. The project price from AED 4,900,000 is for a 4-bedroom villa, so confirm the exact 6-bedroom price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the current price list price for your exact 6-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Villa",
  alertKeyRequirement: "6 Bedroom Villa in Raiha Villas Listing Alerts",
  alertFormName: "6 Bedroom Villa in Raiha Alerts Modal",
  faqBgImg: "/BT/raiha villas/original (8).webp",
  faqBgAlt: "Raiha Villas at Waada FAQs background",
};

export default function SixBedroomVillaRaihaPage() {
  return <PropertyListingClient config={SIX_BED_RAIHA_CONFIG} />;
}

