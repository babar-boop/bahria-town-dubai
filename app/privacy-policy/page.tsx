import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import DisclaimerSection from "../components/DisclaimerSection";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | How We Protect Your Data",
  description:
    "Read our Privacy Policy to learn how we collect, use, and protect your personal information, and how you can manage your data and privacy choices.",
  path: "/privacy-policy",
  image: "/images/orig-waada-community-pool.jpg",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-community-pool.jpg"
            alt="Waada master community — Bahria Town Dubai"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/45" />
        </div>

        <SiteHeader homePrefix="/" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-28 pt-20 sm:px-6">
          <h1 className="font-display text-[52px] leading-[1.05] text-white sm:text-[78px]">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-white/90">
            How bahriatown-dubai.com collects, uses, protects, and respects your personal data when
            you explore properties in Dubai.
          </p>
        </div>
      </header>

      {/* ============================== CONTENT =============================== */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="space-y-10 text-[15.5px] leading-[1.85] text-stone-600">
          <div className="space-y-4 border-b border-stone-200 pb-10">
            <p>
              Welcome to bahriatown-dubai.com (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;,
              or &ldquo;the Website&rdquo;). We respect your privacy and are committed to protecting
              your personal data. This Privacy Policy explains what information we collect, how we
              use it, and the choices you have when you visit our Website or contact us about
              properties in Dubai.
            </p>
            <p>
              By using this Website, you agree to the practices described in this Privacy Policy. If
              you do not agree, please do not use the Website.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              2. Who We Are
            </h2>
            <p>
              This Website is operated by bahriatown-dubai, a real estate marketing and sales business
              based in Dubai, UAE.
            </p>
            <p>
              <strong className="font-semibold text-ink">Please note:</strong> This is not the
              official website of Bahria Town or any developer. We are an independent property
              marketing and consultancy platform that provides general information about off-plan and
              ready properties in Dubai.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              3. Information We Collect
            </h2>
            <div className="space-y-3">
              <h3 className="font-display text-[20px] font-semibold text-gold-dark">
                a) Information you provide to us
              </h3>
              <ul className="list-disc space-y-2 pl-6 marker:text-gold">
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone / WhatsApp number</li>
                <li>Country of residence and nationality (where you share it)</li>
                <li>Property preferences, budget, and investment interests</li>
                <li>
                  Any message or details you submit through enquiry forms, appointment requests,
                  brochure or floor plan download forms, or WhatsApp chat
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-display text-[20px] font-semibold text-gold-dark">
                b) Information collected automatically
              </h3>
              <ul className="list-disc space-y-2 pl-6 marker:text-gold">
                <li>IP address and approximate location</li>
                <li>Browser type, device type, and operating system</li>
                <li>Pages visited, time spent, and referring website</li>
                <li>Cookies and similar tracking technologies (see Section 7)</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-display text-[20px] font-semibold text-gold-dark">
                c) Information from third parties
              </h3>
              <p>
                Data from advertising platforms and analytics providers that help us understand how
                visitors reach and use our Website.
              </p>
            </div>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              4. How We Use Your Information
            </h2>
            <p>We use your information to:</p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>
                Respond to your enquiries and provide property details, prices, payment plans, and
                floor plans
              </li>
              <li>Arrange appointments, calls, and property viewings</li>
              <li>
                Send you updates, offers, and project news (only where you have agreed or where
                permitted by law)
              </li>
              <li>Improve our Website, content, and user experience</li>
              <li>Measure and improve our marketing and advertising performance</li>
              <li>Prevent fraud, spam, and misuse of the Website</li>
              <li>Comply with legal and regulatory obligations</li>
            </ul>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              5. Legal Basis for Processing
            </h2>
            <p>We process your personal data based on one or more of the following:</p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>Your consent (for example, when you submit a form or opt in to marketing)</li>
              <li>Our legitimate interests in operating and improving our business</li>
              <li>Steps taken at your request before entering into a transaction</li>
              <li>
                Compliance with applicable laws in the UAE, including the UAE Federal Decree-Law No.
                45 of 2021 on the Protection of Personal Data (PDPL)
              </li>
            </ul>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              6. Sharing Your Information
            </h2>
            <p>We do not sell your personal data. We may share it with:</p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>
                Developers and project partners, to process your interest in a specific project
              </li>
              <li>Licensed real estate brokerages and sales agents working with us</li>
              <li>
                Service providers, such as CRM, email, hosting, analytics, and advertising tools
              </li>
              <li>Authorities, where required by law, regulation, or legal process</li>
              <li>Business successors, in the event of a merger, acquisition, or restructuring</li>
            </ul>
            <p>
              All third parties are expected to handle your data securely and only for the purpose
              it was shared.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              7. Cookies and Tracking Technologies
            </h2>
            <p>
              Our Website uses cookies and similar technologies, including Google Tag Manager and
              analytics and advertising tools, to:
            </p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>Keep the Website working properly</li>
              <li>Understand how visitors use our pages</li>
              <li>Measure the performance of our marketing campaigns</li>
              <li>Show relevant ads on third-party platforms</li>
            </ul>
            <p>
              You can control or delete cookies through your browser settings. Disabling cookies may
              affect some Website features.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              8. International Transfers
            </h2>
            <p>
              Your information may be stored or processed on servers located outside the UAE or
              outside your country of residence. Where this happens, we take reasonable steps to
              ensure your data remains protected.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              9. Data Retention
            </h2>
            <p>
              We keep your personal data only as long as necessary to fulfil the purposes described
              in this policy, to resolve disputes, and to meet legal or accounting requirements. When
              it is no longer needed, we delete or anonymize it.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              10. Data Security
            </h2>
            <p>
              We use reasonable technical and organizational measures to protect your data from loss,
              misuse, and unauthorized access. However, no method of transmission over the internet
              is 100% secure, and we cannot guarantee absolute security.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              11. Your Rights
            </h2>
            <p>Subject to applicable law, you have the right to:</p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate or incomplete data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw your consent at any time</li>
              <li>Object to or request restriction of certain processing</li>
              <li>Opt out of marketing messages by clicking &ldquo;unsubscribe&rdquo; or contacting us</li>
            </ul>
            <p>
              To exercise these rights, please{" "}
              <a
                href="/contact"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 hover:text-gold"
              >
                contact us
              </a>
              . We may need to verify your identity before responding.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              12. Third-Party Links
            </h2>
            <p>
              Our Website may contain links to other websites, including developer websites and
              partner platforms. We are not responsible for the privacy practices or content of those
              sites. Please review their policies before sharing any information.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              13. Children&rsquo;s Privacy
            </h2>
            <p>
              This Website is not intended for anyone under 18 years of age. We do not knowingly
              collect personal data from minors.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              14. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will be posted
              on this page with a new &ldquo;Last Updated&rdquo; date. Please review it regularly.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              15. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or how we handle your data,{" "}
              <a
                href="/contact"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 hover:text-gold"
              >
                contact us
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =============================== FOOTER =============================== */}
      <DisclaimerSection />
      <SiteFooter />
    </main>
  );
}
