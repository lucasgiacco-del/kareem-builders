import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Kareem Builders",
  description: "Privacy Policy for Kareem Builders — how we collect, use, and protect your information.",
};

const EFFECTIVE_DATE = "July 27, 2026";

export default function PrivacyPolicy() {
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
          Privacy <span className="text-gold-gradient font-semibold italic">Policy</span>
        </h1>
        <p className="font-body font-light text-white/40 text-sm mb-14">
          Effective {EFFECTIVE_DATE}
        </p>

        <div className="flex flex-col gap-10 font-body font-light text-white/60 text-[15px] leading-relaxed">
          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">1. Overview</h2>
            <p>
              Kareem Builders (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your
              privacy. This policy explains what information we collect through
              kareembuilders.com (the &quot;Site&quot;), how we use it, and the choices you
              have. By using the Site, you agree to the practices described here.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">2. Information We Collect</h2>
            <p className="mb-3">
              We collect information you voluntarily provide when you submit our
              contact / quote request form, including:
            </p>
            <ul className="list-disc list-outside pl-5 flex flex-col gap-1.5">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Project details you choose to share in your message</li>
            </ul>
            <p className="mt-3">
              We do not knowingly collect sensitive personal information, and we do not
              use cookies or tracking pixels for advertising purposes on this Site.
              Our hosting provider may automatically log standard technical data (such
              as IP address and browser type) for security and performance purposes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">3. How We Use Your Information</h2>
            <p className="mb-3">We use the information you submit solely to:</p>
            <ul className="list-disc list-outside pl-5 flex flex-col gap-1.5">
              <li>Respond to your quote request or inquiry</li>
              <li>Communicate with you about your project</li>
              <li>Maintain records of client inquiries</li>
            </ul>
            <p className="mt-3">
              We do not sell, rent, or trade your personal information to third
              parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">4. Third-Party Services</h2>
            <p>
              Our contact form is processed by Web3Forms, a third-party form-delivery
              service that forwards your submission to our email inbox. Web3Forms
              processes this data solely to deliver your message to us and is subject
              to its own privacy policy. The Site is hosted on Vercel, which may log
              standard request data as part of providing hosting infrastructure.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">5. Data Retention</h2>
            <p>
              We retain inquiry information for as long as reasonably necessary to
              respond to your request and maintain business records, after which it
              may be deleted.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">6. Your Choices</h2>
            <p>
              You may request that we delete the information you&apos;ve submitted or
              stop contacting you at any time by emailing us at{" "}
              <a href="mailto:kareembuilderscorp@gmail.com" className="text-gold/80 hover:text-gold">
                kareembuilderscorp@gmail.com
              </a>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">7. Children&apos;s Privacy</h2>
            <p>
              This Site is not directed to individuals under 18, and we do not
              knowingly collect information from children.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be
              posted on this page with a revised effective date.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-gold font-normal mb-3">9. Contact Us</h2>
            <p>
              Questions about this policy can be directed to{" "}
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
