'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import Link from 'next/link';

export default function StickyConsultation() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const endingSections = [
      document.querySelector<HTMLElement>('main section[aria-label="Book a consultation"]'),
      document.querySelector<HTMLElement>('footer'),
    ].filter((section): section is HTMLElement => section !== null);
    let heroVisible = hero.getBoundingClientRect().bottom > 0;
    const visibleEndings = new Set<Element>(
      endingSections.filter((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top < window.innerHeight && bounds.bottom > 0;
      }),
    );

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) {
          heroVisible = entry.isIntersecting;
        } else if (entry.isIntersecting) {
          visibleEndings.add(entry.target);
        } else {
          visibleEndings.delete(entry.target);
        }
      }

      setVisible(!heroVisible && visibleEndings.size === 0);
    });
    observer.observe(hero);
    endingSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Book a consultation"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: 24 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="sticky-consultation-position"
        >
          <Link
            href="/contact#form"
            aria-label="Book a Consultation"
            className="sticky-consultation-button"
          >
            <CalendarDays aria-hidden className="h-5 w-5 shrink-0" strokeWidth={1.6} />
            <span aria-hidden className="sticky-consultation-label">
              Book a Consultation
            </span>
          </Link>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
