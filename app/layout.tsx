// app/layout.tsx
import type { Viewport } from 'next';
import Link from 'next/link';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import StickyConsultation from '@/components/layout/StickyConsultation';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import { createSeoMetadata } from '@/lib/seo';
import { SITE } from '@/content/site';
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

export const metadata = createSeoMetadata({
  title: `${SITE.companyName} — UAE & Dubai Business Setup`,
  titleTemplate: `%s — ${SITE.companyName}`,
  description:
    `${SITE.companyName} guides founders, groups and international companies through company formation, free zone, mainland and offshore setup, corporate banking and PRO services in the UAE.`,
  openGraphDescription: 'Your vision deserves a place in Dubai. Full-service UAE business establishment and corporate services.',
  canonicalPath: '/',
});

export const viewport: Viewport = {
  themeColor: '#0B1626',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <Link
          href="/#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:start-4 focus-visible:top-4 focus-visible:z-[60] focus-visible:rounded-btn focus-visible:bg-navy focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:text-dark-foreground"
        >
          Skip to content
        </Link>
        <Header />
        <main id="main" className="scroll-mt-24">{children}</main>
        <StickyConsultation />
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}