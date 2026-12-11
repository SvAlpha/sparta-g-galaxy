import { Camera, Link2, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Logo from '@/components/layout/Logo';
import DubaiClock from '@/components/layout/DubaiClock';
import { NAV_ITEMS, FOOTER_ONLY_LINKS, LEGAL_LINKS } from '@/content/navigation';
import { SERVICES } from '@/content/homepage';
import { SITE } from '@/content/site';

const SOCIAL_ICONS: Record<(typeof SITE.socialLinks)[number]['icon'], LucideIcon> = {
  linkedin: Link2,
  instagram: Camera,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="navy-grain geometric-pattern relative isolate overflow-hidden border-t border-gold-500/25 bg-navy-950 text-dark-foreground">
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-16 start-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[clamp(6rem,20vw,17rem)] font-medium leading-none text-dark-foreground/[0.03]"
      >
        {SITE.companyName}
      </span>
      <Container className="relative z-10 pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-secondary">
              Business setup and corporate services in the UAE — company formation, banking and PRO
              support for founders, groups and international companies.
            </p>
            <div className="mt-8 flex gap-3">
              {SITE.socialLinks.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-btn border border-gold-500/35 text-secondary transition-colors duration-200 hover:border-gold-200 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
                  >
                    <Icon aria-hidden strokeWidth={1.5} className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">Explore</h3>
            <ul className="mt-5 space-y-3">
              {[...NAV_ITEMS, ...FOOTER_ONLY_LINKS].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-secondary transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.label}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-secondary transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-secondary">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>{SITE.officeAddress}</span>
              </li>
              <li>
                <a href={SITE.phoneHref} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
                  <Phone aria-hidden strokeWidth={1.5} className="h-4 w-4 shrink-0 text-gold-500" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
                  <Mail aria-hidden strokeWidth={1.5} className="h-4 w-4 shrink-0 text-gold-500" />
                  {SITE.email}
                </a>
              </li>
            </ul>
            <div className="mt-7">
              <DubaiClock />
              <div
                role="img"
                aria-label={`Map placeholder for ${SITE.officeAddress}`}
                className="footer-map-grid mt-4 flex aspect-[16/9] flex-col items-center justify-center gap-2 border border-gold-500/20 text-center"
              >
                <MapPin aria-hidden strokeWidth={1.4} className="h-5 w-5 text-gold-200" />
                <span className="text-[10px] font-semibold uppercase tracking-eyebrow text-secondary">
                  {SITE.officeAddress}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-secondary md:flex-row md:items-center md:justify-between">
          <span>© {year} {SITE.companyName}. All rights reserved.</span>
          <nav aria-label="Legal">
            <ul className="flex gap-6">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}