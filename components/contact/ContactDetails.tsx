import { Camera, Clock3, Link2, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react';
import Button from '@/components/ui/Button';
import { SITE } from '@/content/site';

const SOCIAL_ICONS: Record<(typeof SITE.socialLinks)[number]['icon'], LucideIcon> = {
  linkedin: Link2,
  instagram: Camera,
};

const whatsappMessage = encodeURIComponent('Hello, I would like to enquire about your services.');
const whatsappHref = `https://wa.me/${SITE.whatsappNumber}?text=${whatsappMessage}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.officeAddress)}`;

export default function ContactDetails() {
  return (
    <div className="rounded-card border border-gold-500/30 bg-navy-950 p-6 text-dark-foreground sm:p-8 lg:p-9">
      <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">Contact</p>
      <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Speak with our team</h2>
      <div aria-hidden className="hairline-gradient mt-5 h-px w-16" />

      <address className="mt-6 not-italic">
        <ul className="divide-y divide-white/10">
          <li className="flex items-start gap-3 py-4">
            <MapPin aria-hidden strokeWidth={1.5} className="mt-0.5 h-5 w-5 shrink-0 text-gold-200" />
            <span className="text-sm leading-relaxed text-secondary">{SITE.officeAddress}</span>
          </li>
          <li>
            <a href={SITE.phoneHref} className="flex min-h-12 items-center gap-3 text-sm text-secondary transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
              <Phone aria-hidden strokeWidth={1.5} className="h-5 w-5 shrink-0 text-gold-200" />
              {SITE.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className="flex min-h-12 items-center gap-3 text-sm text-secondary transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
              <Mail aria-hidden strokeWidth={1.5} className="h-5 w-5 shrink-0 text-gold-200" />
              <span className="break-all">{SITE.email}</span>
            </a>
          </li>
          <li className="flex items-start gap-3 py-4">
            <Clock3 aria-hidden strokeWidth={1.5} className="mt-0.5 h-5 w-5 shrink-0 text-gold-200" />
            <span className="text-sm leading-relaxed text-secondary">{SITE.workingHours}</span>
          </li>
        </ul>
      </address>

      <Button href={whatsappHref} external size="lg" className="mt-5 w-full">
        <MessageCircle aria-hidden strokeWidth={1.6} className="h-5 w-5" />
        Chat on WhatsApp
      </Button>

      <div className="mt-6 flex flex-wrap gap-3">
        {SITE.socialLinks.map((social) => {
          const Icon = SOCIAL_ICONS[social.icon];
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 border border-gold-500/35 px-4 py-2 text-sm text-secondary transition-colors hover:border-gold-200 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
            >
              <Icon aria-hidden strokeWidth={1.5} className="h-4 w-4 text-gold-200" />
              {social.label}
            </a>
          );
        })}
      </div>

      <div className="footer-map-grid mt-8 border border-gold-500/25 p-5">
        <div className="flex items-center gap-3">
          <MapPin aria-hidden strokeWidth={1.5} className="h-5 w-5 shrink-0 text-gold-200" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-gold-200">Dubai office</p>
            <p className="mt-1 text-xs leading-relaxed text-secondary">{SITE.officeAddress}</p>
          </div>
        </div>
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-dark-foreground underline decoration-gold-500/60 underline-offset-4 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
