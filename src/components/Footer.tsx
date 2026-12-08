import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { Link } from "@/lib/router";
import { BUSINESS, OCCASIONS } from "@/data/catalog";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Occasions", to: "/occasions" },
  { label: "About Us", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-[20px] font-semibold text-cream">{title}</h3>
      <ul className="mt-5 space-y-2.5 text-[14px]">{children}</ul>
    </div>
  );
}

const footerLink = "text-ink-300 transition-colors duration-200 hover:text-cream";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-ink-300">
      <Container className="relative py-12 lg:py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-4 font-display text-[16px] tracking-wide text-blush-300">{BUSINESS.tagline}</p>
          </div>

          <FooterColumn title="Quick Links">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Occasions">
            {OCCASIONS.map((occasion) => (
              <li key={occasion.slug}>
                <Link to={`/occasions/${occasion.slug}`} className={footerLink}>
                  {occasion.short}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <div>
            <h3 className="font-display text-[20px] font-semibold text-cream">Contact Us</h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <a href={`mailto:${BUSINESS.email}`} className={`${footerLink} flex items-center gap-3 break-all`}>
                  <Mail className="size-4 shrink-0 text-blush-300" /> {BUSINESS.email}
                </a>
              </li>
              <li>
                <a href={BUSINESS.phoneHref} className={`${footerLink} flex items-center gap-3`}>
                  <Phone className="size-4 shrink-0 text-blush-300" /> {BUSINESS.phone}
                </a>
              </li>
            </ul>
            <p className="mt-8 -rotate-2 font-script text-[34px] leading-none text-gold-light">
              Because every moment
              <br />
              deserves flowers <span className="text-blush-300">♥</span>
            </p>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} La Vie en Rose Flowers LLC. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className={footerLink}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={footerLink}>
              Terms &amp; Conditions
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
