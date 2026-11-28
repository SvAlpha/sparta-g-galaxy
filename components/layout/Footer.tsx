import { Camera, Link2, Mail, MapPin, Phone, X } from 'lucide-react';
import Container from '@/components/ui/Container';
import Logo from '@/components/layout/Logo';
import { NAV_ITEMS, LEGAL_LINKS } from '@/content/navigation';
import { SERVICES, CONTACT, SOCIALS } from '@/content/homepage';

const SOCIAL_ICONS = { linkedin: Link2, instagram: Camera, x: X };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-ivory">
      <Container className="pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ivory/60">
              Business setup and corporate services in the UAE — company formation, banking and PRO
              support for founders, groups and international companies.
            </p>
            <div className="mt-8 flex gap-3">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ivory/70 transition-colors duration-200 hover:border-gold hover:text-gold"
                  >
                    <Icon aria-hidden className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-ivory/70 transition-colors hover:text-gold">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-sm text-ivory/70 transition-colors hover:text-gold">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/70">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{CONTACT.address}</span>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-3 transition-colors hover:text-gold">
                  <Phone aria-hidden className="h-4 w-4 shrink-0 text-gold" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                  <Mail aria-hidden className="h-4 w-4 shrink-0 text-gold" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <span>© {year} Sparta G Consultancy. All rights reserved.</span>
          <nav aria-label="Legal">
            <ul className="flex gap-6">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}