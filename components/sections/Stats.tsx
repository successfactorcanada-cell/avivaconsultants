'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/motion';

const stats = [
  { value: 100, suffix: '+', label: 'Students Guided',        desc: 'Successful admissions across 8 countries' },
  { value: 95,  suffix: '%', label: 'Visa Success Rate',      desc: 'Industry-leading approval rate' },
  { value: 700, suffix: '+', label: 'Partner Universities',   desc: 'Global network across 8 destinations' },
  { value: 5,   suffix: '+', label: 'Years of Excellence',    desc: 'Founded 2019, growing every year' },
];

function useCountUp(target: number, isActive: boolean, duration = 1800) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const start = performance.now();

    function update(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }, [isActive, target, duration]);

  return count;
}

function StatItem({ value, suffix, label, desc, isActive }: {
  value: number;
  suffix: string;
  label: string;
  desc: string;
  isActive: boolean;
}) {
  const count = useCountUp(value, isActive);

  return (
    <motion.div variants={fadeUp} className="text-center md:text-left">
      <p className="font-tight font-extrabold text-6xl md:text-7xl text-brand-paper leading-none">
        {count}{suffix}
      </p>
      <p className="mt-2 font-semibold text-brand-amber text-lg">{label}</p>
      <p className="mt-1 text-brand-paper/50 text-sm">{desc}</p>
    </motion.div>
  );
}

export default function Stats() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section
      ref={ref}
      className="bg-brand-midnight py-24"
      aria-labelledby="stats-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16 text-center"
        >
          <motion.p variants={fadeUp} className="text-sm font-medium text-brand-paper/40 uppercase tracking-widest mb-3">
            By the numbers
          </motion.p>
          <motion.h2
            variants={fadeUp}
            id="stats-heading"
            className="font-tight font-extrabold text-5xl md:text-6xl tracking-tight text-brand-paper"
          >
            Results that speak.
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          {stats.map((s) => (
            <StatItem key={s.label} {...s} isActive={inView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
