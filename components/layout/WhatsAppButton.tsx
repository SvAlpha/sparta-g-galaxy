import { MessageCircle } from 'lucide-react';
import { CONTACT } from '@/content/homepage';

const whatsappHref = `https://wa.me/${CONTACT.phone.replace(/\D/g, '')}`;

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact Sparta G on WhatsApp at ${CONTACT.phone}`}
      className="whatsapp-button-position fixed end-5 z-40 grid h-12 w-12 place-items-center border border-gold-500/60 bg-navy-900 text-gold-200 shadow-soft transition-colors duration-200 hover:border-gold-200 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 motion-reduce:transition-none"
    >
      <MessageCircle aria-hidden strokeWidth={1.5} className="h-5 w-5" />
    </a>
  );
}
