import Link from "next/link";
import Logo from "./Logo";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="group">
            <div className="mb-6">
              <Logo variant="muted" />
            </div>
            <p className="font-body font-light text-white/30 text-sm leading-relaxed max-w-xs">
              We specialize in custom designer homes — new construction and renovation,
              commercial and residential.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="section-label mb-6">Navigation</p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-body font-light text-white/30 hover:text-gold text-sm transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label mb-6">Contact</p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+15168001390"
                className="font-body font-light text-white/30 hover:text-gold text-sm transition-colors w-fit"
              >
                (516) 800-1390
              </a>
              <a
                href="mailto:kareembuilderscorp@gmail.com"
                className="font-body font-light text-white/30 hover:text-gold text-sm transition-colors w-fit"
              >
                kareembuilderscorp@gmail.com
              </a>
              <p className="font-body font-light text-white/30 text-sm leading-relaxed">
                Serving NY · NJ · CT · PA · NE · KS · CO
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-divider mb-8" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body font-light text-white/20 text-xs tracking-widest">
            © {new Date().getFullYear()} Kareem Builders. All rights reserved. Coded and maintained by Lucas Giacco.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="font-body font-light text-white/20 hover:text-gold text-xs tracking-widest transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-body font-light text-white/20 hover:text-gold text-xs tracking-widest transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
