'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, Building2, ChevronDown, Compass, FileCheck2, Globe, Landmark, Menu, X } from 'lucide-react';
import clsx from 'clsx';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Logo from '@/components/layout/Logo';
import { NAV_ITEMS } from '@/content/navigation';
import { SERVICES, type ServiceItem } from '@/content/homepage';

const SERVICE_ICONS = {
  company: Building2,
  freezone: Compass,
  mainland: Landmark,
  offshore: Globe,
  banking: Banknote,
  pro: FileCheck2,
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const onDark = !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMenuOpen(false);
      setServicesOpen(false);
      setMobileServicesOpen(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close dropdown on outside click / Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setServicesOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);

  const navLink = (item: (typeof NAV_ITEMS)[number]) => (
    <Link
      key={item.label}
      href={item.href}
      className={clsx(
        'relative py-2 text-[14px] font-medium tracking-[0.01em] transition-colors duration-200',
        'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none',
        onDark ? 'text-ivory/85 hover:text-ivory' : 'text-slate hover:text-navy',
      )}
    >
      {item.label}
    </Link>
  );

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        onDark ? 'bg-transparent' : 'border-b border-sand bg-white text-navy',
      )}
    >
      <div aria-hidden className="h-px w-full bg-gold/80" />

      <Container>
        <div className="flex h-[84px] items-center justify-between gap-6 lg:h-[92px]">
          <Logo light={onDark} />

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLink(NAV_ITEMS[0])}
            {navLink(NAV_ITEMS[1])}

            {/* Services dropdown */}
            <li
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
                className={clsx(
                  'inline-flex items-center gap-1.5 py-2 text-[14px] font-medium tracking-[0.01em] transition-colors duration-200',
                  onDark ? 'text-ivory/85 hover:text-ivory' : 'text-slate hover:text-navy',
                )}
              >
                Services
                <ChevronDown
                  aria-hidden
                  className={clsx('h-3.5 w-3.5 transition-transform duration-200', servicesOpen && 'rotate-180')}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="overflow-hidden rounded-card border border-sand bg-white p-2 shadow-refined"
                    >
                      <ul className="grid gap-1 sm:grid-cols-2">
                        {SERVICES.map((s: ServiceItem) => {
                          const Icon = SERVICE_ICONS[s.icon];
                          return (
                            <li key={s.label}>
                              <Link
                                href={s.href}
                                className="group flex items-start gap-3 rounded-[8px] px-4 py-3 transition-colors duration-150 hover:bg-ivory"
                              >
                                <Icon aria-hidden className="mt-0.5 h-[18px] w-[18px] shrink-0 text-navy transition-colors group-hover:text-gold-700" />
                                <span>
                                  <span className="block text-sm font-semibold text-navy">{s.label}</span>
                                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-soft">{s.short}</span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-2 flex items-center justify-between border-t border-sand px-4 py-3">
                        <Link
                          href="/services"
                          className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-700 hover:text-navy"
                        >
                          All services
                        </Link>
                        <span aria-hidden className="h-px w-16 bg-sand" />
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </li>

            {NAV_ITEMS.slice(2).map(navLink)}
          </nav>

          <div className="flex items-center gap-3">
            <Button href="/contact" className="hidden h-12 !px-5 sm:inline-flex">
              Book a Consultation
            </Button>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={clsx(
                'grid h-12 w-12 place-items-center rounded-btn border transition-colors lg:hidden',
                onDark ? 'border-white/30 text-ivory hover:border-white' : 'border-sand-deep text-navy hover:border-navy',
              )}
            >
              {menuOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden border-b border-sand bg-white lg:hidden"
          >
            <Container className="pb-10 pt-6">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_ITEMS.slice(0, 2).map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="border-b border-sand/70 py-4 font-display text-[24px] text-navy"
                  >
                    {item.label}
                  </Link>
                ))}

                {/* Services disclosure */}
                <div className="border-b border-sand/70">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-4 font-display text-[24px] text-navy"
                  >
                    Services
                    <ChevronDown
                      aria-hidden
                      className={clsx('h-5 w-5 text-slate-soft transition-transform duration-200', mobileServicesOpen && 'rotate-180')}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-1 pb-4 pl-3">
                          {SERVICES.map((s) => {
                            const Icon = SERVICE_ICONS[s.icon];
                            return (
                              <Link
                                key={s.label}
                                href={s.href}
                                className="flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-[15px] font-medium text-slate-soft transition-colors hover:bg-ivory hover:text-navy"
                              >
                                <Icon aria-hidden className="h-4 w-4 text-gold-700" />
                                {s.label}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                {NAV_ITEMS.slice(2).map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="border-b border-sand/70 py-4 font-display text-[24px] text-navy"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-8">
                <Button href="/contact" size="lg" className="w-full">
                  Book a Consultation
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}