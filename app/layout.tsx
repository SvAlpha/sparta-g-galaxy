// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import StickyConsultation from '@/components/layout/StickyConsultation';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Sparta G Consultancy — UAE & Dubai Business Setup',
    template: '%s — Sparta G Consultancy',
  },
  description:
    'Sparta G Consultancy guides founders, groups and international companies through company formation, free zone, mainland and offshore setup, corporate banking and PRO services in the UAE.',
  openGraph: {
    title: 'Sparta G Consultancy — UAE & Dubai Business Setup',
    description: 'Your vision deserves a place in Dubai. Full-service UAE business establishment and corporate services.',
    locale: 'en_AE',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0B1626',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-btn focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-dark-foreground"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <StickyConsultation />
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}