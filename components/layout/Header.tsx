'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  const [heroPassed, setHeroPassed] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setHeroPassed(!entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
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

  const isNavItemActive = (item: (typeof NAV_ITEMS)[number]) =>
    item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const navLink = (item: (typeof NAV_ITEMS)[number]) => {
    const active = isNavItemActive(item);

    return (
      <Link
        key={item.label}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={clsx(
          'relative inline-flex min-h-11 items-center py-2 text-[14px] font-medium leading-none tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200',
          'nav-underline after:absolute after:-bottom-0.5 after:start-0 after:h-px after:w-full after:scale-x-0 after:bg-gold-500 after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none',
          'text-dark-foreground/90 hover:text-gold-200',
        )}
      >
        {item.label}
      </Link>
    );
  };

  const servicesActive = pathname === '/services' || pathname.startsWith('/services/');

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-50 h-20 transition-colors duration-300',
        !scrolled && !menuOpen
          ? 'bg-transparent'
          : 'border-b border-gold-500/25 bg-navy-950/95 text-dark-foreground shadow-sm shadow-black/10 backdrop-blur-xl',
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ivory/10">
        <span ref={progressRef} className="scroll-progress-fill block h-full w-full bg-gold-500" />
      </div>

      <Container className="h-full">
        <div className="flex h-full items-center justify-between gap-6">
          <Logo light />

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden h-full items-center gap-8 lg:flex">
            {navLink(NAV_ITEMS[0])}
            {navLink(NAV_ITEMS[1])}

            {/* Services dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                id="desktop-services-trigger"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen((v) => !v)}
                aria-current={servicesActive ? 'page' : undefined}
                className={clsx(
                  'nav-underline relative inline-flex min-h-11 items-center gap-2 py-2 text-[14px] font-medium leading-none tracking-[0.01em] text-dark-foreground/90 transition-colors duration-200 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200',
                  'after:absolute after:-bottom-0.5 after:start-0 after:h-px after:w-full after:bg-gold-500 after:transition-transform after:duration-300 motion-reduce:after:transition-none',
                  servicesActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                )}
              >
                Services
                <ChevronDown
                  aria-hidden
                  className={clsx('h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none', servicesOpen && 'rotate-180')}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <div id="desktop-services-menu" className="absolute start-1/2 top-full w-[min(560px,calc(100vw-2rem))] -translate-x-1/2 pt-4">
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
                      className="overflow-hidden rounded-card border border-gold-500/25 bg-navy-900 p-2 shadow-soft"
                    >
                      <ul className="grid gap-1 sm:grid-cols-2">
                        {SERVICES.map((s: ServiceItem) => {
                          const Icon = SERVICE_ICONS[s.icon];
                          const active = pathname === `/services/${s.slug}`;
                          return (
                            <li key={s.label}>
                              <Link
                                href={`/services/${s.slug}`}
                                aria-current={active ? 'page' : undefined}
                                className={clsx(
                                  'group flex min-h-14 items-start gap-3 rounded-btn px-4 py-3 transition-colors duration-200 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200',
                                  active && 'bg-white/5',
                                )}
                              >
                                <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-500 transition-colors" />
                                <span>
                                  <span className="block text-sm font-semibold text-dark-foreground">{s.label}</span>
                                  <span className="mt-0.5 block text-[13px] leading-snug text-secondary">{s.short}</span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-2 flex items-center justify-between border-t border-white/10 px-4 py-3">
                        <Link
                          href="/services"
                          aria-current={pathname === '/services' ? 'page' : undefined}
                          className="min-h-11 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-200 hover:text-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
                        >
                          All services
                        </Link>
                        <span aria-hidden className="h-px w-16 bg-gold-500/50" />
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {NAV_ITEMS.slice(2).map(navLink)}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="/contact#form"
              variant="outlineGold"
              className={clsx(
                '!hidden !px-5 !text-[15px] !font-medium !tracking-wide',
                !heroPassed && 'lg:!inline-flex',
              )}
            >
              Book a Consultation
            </Button>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={clsx(
                'grid h-11 w-11 place-items-center rounded-btn border border-gold-500/50 text-dark-foreground transition-colors hover:border-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 lg:hidden',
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
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            className="overflow-hidden border-b border-gold-500/25 bg-navy-950 lg:hidden"
          >
            <Container className="pb-10 pt-6">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_ITEMS.slice(0, 2).map((item) => {
                  const active = isNavItemActive(item);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={clsx(
                        'min-h-14 border-b border-white/10 py-4 font-display text-[24px] transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200',
                        active ? 'text-gold-200' : 'text-dark-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                {/* Services disclosure */}
                <div className="border-b border-white/10">
                  <button
                    type="button"
                    id="mobile-services-trigger"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-menu"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    aria-current={servicesActive ? 'page' : undefined}
                    className={clsx(
                      'flex min-h-14 w-full items-center justify-between py-4 text-start font-display text-[24px] transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200',
                      servicesActive ? 'text-gold-200' : 'text-dark-foreground',
                    )}
                  >
                    Services
                    <ChevronDown
                      aria-hidden
                      className={clsx('h-5 w-5 text-gold-500 transition-transform duration-200', mobileServicesOpen && 'rotate-180')}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                        id="mobile-services-menu"
                        className="overflow-hidden"
                      >
                        <ul className="flex flex-col gap-1 pb-4 ps-3">
                          <li>
                            <Link
                              href="/services"
                              aria-current={pathname === '/services' ? 'page' : undefined}
                              className="flex min-h-11 items-center rounded-btn px-3 py-2.5 text-[15px] font-semibold text-gold-200 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
                            >
                              All services
                            </Link>
                          </li>
                          {SERVICES.map((s) => {
                            const Icon = SERVICE_ICONS[s.icon];
                            const active = pathname === `/services/${s.slug}`;
                            return (
                              <li key={s.label}>
                                <Link
                                  href={`/services/${s.slug}`}
                                  aria-current={active ? 'page' : undefined}
                                  className={clsx(
                                    'flex min-h-11 items-center gap-3 rounded-btn px-3 py-2.5 text-[15px] font-medium transition-colors hover:bg-white/5 hover:text-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200',
                                    active ? 'text-gold-200' : 'text-secondary',
                                  )}
                                >
                                  <Icon aria-hidden strokeWidth={1.5} className="h-4 w-4 text-gold-500" />
                                  {s.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {NAV_ITEMS.slice(2).map((item) => {
                  const active = isNavItemActive(item);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={clsx(
                        'min-h-14 border-b border-white/10 py-4 font-display text-[24px] transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200',
                        active ? 'text-gold-200' : 'text-dark-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-8">
                <Button href="/contact#form" variant="primary" size="lg" className="w-full !text-[15px] !font-medium !tracking-wide">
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