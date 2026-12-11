import { MessageCircle } from 'lucide-react';
import { SITE } from '@/content/site';

const whatsappHref = `https://wa.me/${SITE.whatsappNumber}`;

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact ${SITE.companyName} on WhatsApp at ${SITE.phone}`}
      className="whatsapp-button-position fixed z-40 grid h-11 w-11 place-items-center border border-gold-500/60 bg-navy-900 text-gold-200 shadow-soft transition-colors duration-200 hover:border-gold-200 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 motion-reduce:transition-none sm:h-12 sm:w-12"
    >
      <MessageCircle aria-hidden strokeWidth={1.5} className="h-5 w-5" />
    </a>
  );
}
