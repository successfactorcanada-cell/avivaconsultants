'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/motion';

const CIRCUMFERENCE = 2 * Math.PI * 40;

interface StatRing {
  value: number;
  maxValue: number;
  suffix: string;
  label: string;
  desc: string;
  ringColor: string;
  breakdown: { label: string; pct: number }[];
}

const stats: StatRing[] = [
  {
    value: 100, maxValue: 200, suffix: '+', label: 'Students Guided',
    desc: 'Successful admissions across 8 countries',
    ringColor: '#F5A623',
    breakdown: [
      { label: 'Study Abroad', pct: 72 },
      { label: 'Immigration',  pct: 18 },
      { label: 'Business',     pct: 10 },
    ],
  },
  {
    value: 95, maxValue: 100, suffix: '%', label: 'Visa Success Rate',
    desc: 'Industry-leading approval rate since 2019',
    ringColor: '#2EC4B6',
    breakdown: [
      { label: 'Canada',    pct: 97 },
      { label: 'UK',        pct: 95 },
      { label: 'Australia', pct: 93 },
      { label: 'Other',     pct: 94 },
    ],
  },
  {
    value: 700, maxValue: 1000, suffix: '+', label: 'Partner Universities',
    desc: 'Global network across 8 destinations',
    ringColor: '#7B5EA7',
    breakdown: [
      { label: 'Canada',  pct: 22 },
      { label: 'UK',      pct: 28 },
      { label: 'USA',     pct: 30 },
      { label: 'Other',   pct: 20 },
    ],
  },
  {
    value: 5, maxValue: 10, suffix: '+', label: 'Years Excellence',
    desc: 'Founded 2019, growing every year',
    ringColor: '#FFCA28',
    breakdown: [
      { label: 'Avg NPS',       pct: 92 },
      { label: 'Repeat clients', pct: 38 },
      { label: 'Referrals',     pct: 55 },
    ],
  },
];

function useCountUp(target: number, isActive: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    const start = performance.now();
    function update(now: number) {
      const p = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(e * target));
      if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }, [isActive, target, duration]);
  return count;
}

function RingItem({ stat, isActive }: { stat: StatRing; isActive: boolean }) {
  const [hovered, setHovered] = useState(false);
  const count    = useCountUp(stat.value, isActive);
  const dashOff  = CIRCUMFERENCE * (1 - stat.value / stat.maxValue);

  return (
    <div
      className="flex flex-col items-center gap-4 group cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Ring */}
      <div className="relative w-28 h-28">
        <svg viewBox="0 0 96 96" className="w-full h-full -rotate-90" aria-hidden="true">
          {/* Track */}
          <circle cx="48" cy="48" r="40" stroke="rgba(247,248,252,0.08)" strokeWidth="8" fill="none" />
          {/* Animated fill */}
          <motion.circle
            cx="48" cy="48" r="40"
            stroke={stat.ringColor}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            animate={isActive ? { strokeDashoffset: dashOff } : { strokeDashoffset: CIRCUMFERENCE }}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-tight font-extrabold text-2xl text-brand-paper leading-none">
            {count}{stat.suffix}
          </span>
        </div>
      </div>

      {/* Label */}
      <div className="text-center">
        <p className="font-semibold text-sm" style={{ color: stat.ringColor }}>{stat.label}</p>
        <p className="text-xs text-brand-paper/40 mt-1">{stat.desc}</p>
      </div>

      {/* Hover micro-chart */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 6, height: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full overflow-hidden"
          >
            <div className="space-y-2 min-w-[160px]">
              {stat.breakdown.map((b) => (
                <div key={b.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-brand-paper/50">{b.label}</span>
                    <span className="text-brand-paper/70">{b.pct}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-brand-paper/10 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: stat.ringColor }}
                      initial={{ width: '0%' }}
                      animate={{ width: `${b.pct}%` }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function StatsRings() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: '#0E1E3D' }}
      aria-labelledby="stats-heading"
    >
      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F7F8FC' fill-opacity='1'%3E%3Cpath d='M0 0h1v40H0zm40 0h-1v40h1zM0 0v1h40V0zm0 40v-1h40v1z'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
          <motion.p variants={fadeUp} className="mt-4 text-brand-paper/40 text-sm">
            Hover any metric to see the breakdown
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 justify-items-center">
          {stats.map((s) => (
            <RingItem key={s.label} stat={s} isActive={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
