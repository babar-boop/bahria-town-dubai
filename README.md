# Bahria Town Dubai — Home Page (Next.js + Tailwind CSS)

Home page built from `Bahria_home_page_final.pdf` (Figma export, 1920px, 1 page).
Next.js 16.4.6 + React 19 + Tailwind CSS 4.3.3. No backend — front-end only v1.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Sections (same order as the PDF)
Hero + floating pill nav, property search bar, Waada By BT Properties,
Explore Properties, Price Overview carousel, Payment Plan (20/40/40),
Amenities & Facilities, Project Gallery, Interactive Map (Altura / Cascada /
Rayhan / Raiha), Location Connectivity (07 / 25 / 30 mins), Why Invest,
SEO text blocks, FAQs accordion, Reels & Shorts, Get Price List / Book a
Viewing form, footer.

## Notes
- All photos are the PDF's own images, extracted and compressed into
  `public/images/` (hero, waada, explore, price, gallery, masterplan,
  why-invest, reels).
- Amenities: the PDF repeats the same 8 tiles twice (16 tiles). The site
  shows the 8 unique amenities once — tell me if you want the repeat.
- "Starting from 550 AED" is copied exactly as in the PDF — confirm the
  real starting price; it looks like a truncated figure.
- Lead form is front-end only (success message, no backend/CRM yet).
  WhatsApp button uses +971 50 000 0000 from the PDF — replace with the
  real number before going live.
- Other pages: send the remaining PDFs and they will be built in the
  same design system (same colours, fonts, header/footer).
