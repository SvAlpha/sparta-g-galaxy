'use client';

import { useEffect, useRef, useState } from 'react';

export default function CountUp({ value }: { value: number }) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let hasCounted = false;
    let frameId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (hasCounted || !entries.some((entry) => entry.isIntersecting)) return;
        hasCounted = true;
        observer.disconnect();

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setCount(value);
          return;
        }

        const start = performance.now();
        const duration = 700;
        const animate = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setCount(Math.round(value * progress));
          if (progress < 1) frameId = window.requestAnimationFrame(animate);
        };
        frameId = window.requestAnimationFrame(animate);
      },
      { threshold: 0.6 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [value]);

  return (
    <span aria-hidden ref={elementRef}>
      {new Intl.NumberFormat('en').format(count)}
    </span>
  );
}
