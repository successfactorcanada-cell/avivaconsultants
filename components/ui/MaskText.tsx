'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { maskReveal, EASE_OUT_EXPO } from '@/lib/motion';

interface MaskTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'span';
}

export default function MaskText({
  text,
  className,
  delay = 0,
  stagger = 0.05,
  as: Tag = 'p',
}: MaskTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const words = text.split(' ');

  return (
    <Tag ref={ref as React.RefObject<HTMLElement & HTMLParagraphElement>} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={maskReveal}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7, delay: delay + i * stagger, ease: EASE_OUT_EXPO }}
            aria-hidden="true"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
