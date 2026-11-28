'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Single, consistent reveal primitive used across every section. */
export default function Reveal({ children, className, delay = 0, y = 20 }: RevealProps) {
  const reduce = usePrefersReducedMotion();
  const revealClassName = clsx('reduced-motion-visible', className);

  if (reduce) {
    return <div className={revealClassName}>{children}</div>;
  }

  return (
    <motion.div
      className={revealClassName}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}