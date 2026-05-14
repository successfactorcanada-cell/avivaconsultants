'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/lib/motion';
import MagneticCard from '@/components/ui/MagneticCard';

const pillars = [
  {
    num:   '01',
    title: 'Study Abroad',
    desc:  'From IELTS prep to visa approval — we engineer your path to the world\'s top universities across 8 destination countries.',
    href:  '/study-abroad',
    gradientFrom: '#2EC4B6',
    gradientTo:   '#1aa8a0',
    text:  'text-brand-ink',
    illustration: StudyIllo,
  },
  {
    num:   '02',
    title: 'Business & Investment Migration',
    desc:  'Investor visas, startup visa programs, Golden Visas, and business setup consultancy in Canada, UK, UAE, and Turkey.',
    href:  '/business-investment',
    gradientFrom: '#E05C6F',
    gradientTo:   '#c8384c',
    text:  'text-brand-ink',
    illustration: BusinessIllo,
  },
  {
    num:   '03',
    title: 'Immigration Services',
    desc:  'Work permits, PR pathways, family sponsorship, and citizenship-by-investment routing — expertly managed, end to end.',
    href:  '/immigration',
    gradientFrom: '#7B5EA7',
    gradientTo:   '#5f4590',
    text:  'text-brand-paper',
    illustration: ImmigrationIllo,
  },
];

function StudyIllo() {
  return (
    <svg viewBox="0 0 120 80" className="w-28 h-20" aria-hidden="true">
      <rect x="20" y="20" width="60" height="44" rx="6" fill="#0E1E3D" />
      <rect x="28" y="28" width="44" height="6" rx="2" fill="#F5A623" />
      <rect x="28" y="38" width="36" height="4" rx="2" fill="#F5A623" opacity="0.5" />
      <rect x="28" y="46" width="28" height="4" rx="2" fill="#F5A623" opacity="0.3" />
      <polygon points="50,10 64,22 36,22" fill="#FFCA28" />
      <circle cx="90" cy="24" r="10" fill="#E05C6F" opacity="0.8" />
      <text x="90" y="28" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">A+</text>
    </svg>
  );
}

function BusinessIllo() {
  return (
    <svg viewBox="0 0 120 80" className="w-28 h-20" aria-hidden="true">
      <rect x="30" y="30" width="50" height="36" rx="5" fill="#0D1321" />
      <rect x="40" y="22" width="30" height="10" rx="3" fill="#0D1321" stroke="#2EC4B6" strokeWidth="2" />
      <line x1="30" y1="48" x2="80" y2="48" stroke="#2EC4B6" strokeWidth="2" />
      <circle cx="55" cy="48" r="6" fill="#2EC4B6" />
      <path d="M30 60 L42 50 L54 56 L66 44 L80 52" stroke="#F5A623" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ImmigrationIllo() {
  return (
    <svg viewBox="0 0 120 80" className="w-28 h-20" aria-hidden="true">
      <circle cx="50" cy="40" r="28" fill="#0E1E3D" />
      <circle cx="50" cy="40" r="28" stroke="#7B5EA7" strokeWidth="2" fill="none" />
      <ellipse cx="50" cy="40" rx="28" ry="11" stroke="#7B5EA7" strokeWidth="1.5" fill="none" opacity="0.5" />
      <line x1="50" y1="12" x2="50" y2="68" stroke="#7B5EA7" strokeWidth="1.5" opacity="0.5" />
      <path d="M80 30 L95 24 L92 36 Z" fill="#FFCA28" />
      <line x1="78" y1="32" x2="92" y2="30" stroke="#FFCA28" strokeWidth="1.5" />
    </svg>
  );
}

export default function Pillars() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section
      ref={ref}
      className="py-24 bg-brand-paper max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      aria-labelledby="pillars-heading"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="mb-16"
      >
        <motion.p variants={fadeUp} className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-3">
          What we do
        </motion.p>
        <motion.h2
          variants={fadeUp}
          id="pillars-heading"
          className="font-tight font-extrabold text-5xl md:text-6xl lg:text-7xl tracking-tight text-brand-ink"
        >
          Three pillars,<br />one mission.
        </motion.h2>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="grid md:grid-cols-3 gap-6"
      >
        {pillars.map((pillar) => {
          const Illo = pillar.illustration;
          return (
            <motion.div key={pillar.num} variants={fadeUp}>
              <MagneticCard
                gradientFrom={pillar.gradientFrom}
                gradientTo={pillar.gradientTo}
                className={`relative rounded-3xl p-8 ${pillar.text} flex flex-col justify-between min-h-[340px] group overflow-hidden`}
              >
                <div>
                  <p className="font-tight font-bold text-6xl opacity-20 leading-none mb-6">{pillar.num}</p>
                  <h3 className="font-tight font-bold text-2xl mb-3">{pillar.title}</h3>
                  <p className="text-sm opacity-70 leading-relaxed max-w-xs">{pillar.desc}</p>
                </div>
                <div className="flex items-end justify-between mt-8">
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center gap-2 font-medium text-sm hover:gap-3 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 rounded"
                  >
                    Explore
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <div className="opacity-80">
                    <Illo />
                  </div>
                </div>
              </MagneticCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
