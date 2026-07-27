import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Kareem Builders",
  description: "Terms of Service for Kareem Builders — the terms governing use of this website.",
};

const EFFECTIVE_DATE = "July 27, 2026";

export default function TermsOfService() {
  return (
    <main className="bg-obsidian min-h-screen">
      {/* Simple header */}
      <header className="border-b border-white/5 py-6">
        <div className="max-w-3xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="group">
            <Logo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-body font-light text-white/40 hover:text-gold text-xs tracking-widest uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            Back
          </Link>
        </div>
      </header>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-6 py-20">
        <p className="section-label mb-4">Legal</p>
        <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-light text-white mb-3">
          Terms of <span className="text-gold-gradient font-semibold italic">Service</span>
        </h1>
        <p className="font-body font-light text-white/40 text-sm mb-14">
          Effective {EFFECTIVE_DATE}
        </p>

        <div className="flex flex-col gap-10 font-body font-light text-white/60 text-[15px] leading-relaxed">
          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using kareembuilders.com (the &quot;Site&quot;), you agree
              to be bound by these Terms of Service. If you do not agree, please do
              not use the Site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">2. Informational Purpose</h2>
            <p>
              This Site is provided to showcase the services and past work of Kareem
              Builders and to allow prospective clients to request a quote. Content on
              this Site, including project photos, pricing indications, and
              descriptions, is for general informational purposes only and does not
              constitute a binding offer, quote, or contract.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">3. Quotes &amp; Estimates</h2>
            <p>
              Submitting the contact form does not create a contractual relationship
              between you and Kareem Builders. Any pricing, timeline, or scope
              discussed as a result of your inquiry is only binding once confirmed in
              a separate written agreement or signed contract.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">4. Accuracy of Information</h2>
            <p>
              We aim to keep the content on this Site accurate and up to date, but we
              make no warranties, express or implied, about the completeness,
              reliability, or accuracy of the information presented, including
              project photos and service area listings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">5. Intellectual Property</h2>
            <p>
              All text, photos, graphics, and branding on this Site are the property
              of Kareem Builders unless otherwise noted, and may not be reproduced or
              used without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">6. Third-Party Services</h2>
            <p>
              This Site uses Web3Forms to deliver contact form submissions and is
              hosted on Vercel. Use of the Site&apos;s contact form is also subject to
              Web3Forms&apos; terms and privacy practices.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">7. Limitation of Liability</h2>
            <p>
              Kareem Builders is not liable for any damages arising from your use of,
              or inability to use, this Site, to the fullest extent permitted by law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">8. Governing Law</h2>
            <p>
              These Terms are governed by the laws of the State of New York, without
              regard to conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">9. Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of the Site
              after changes are posted constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">10. Contact Us</h2>
            <p>
              Questions about these Terms can be directed to{" "}
              <a href="mailto:kareembuilderscorp@gmail.com" className="text-gold/80 hover:text-gold">
                kareembuilderscorp@gmail.com
              </a>{" "}
              or{" "}
              <a href="tel:+15168001390" className="text-gold/80 hover:text-gold">
                (516) 800-1390
              </a>.
            </p>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  );
}
