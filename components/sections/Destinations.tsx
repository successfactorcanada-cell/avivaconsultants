'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { staggerContainer, scaleIn } from '@/lib/motion';
import { countries } from '@/lib/countries';

export default function Destinations() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <section
      ref={ref}
      className="py-24 bg-brand-paper"
      aria-labelledby="destinations-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-3">Study destinations</p>
            <h2
              id="destinations-heading"
              className="font-tight font-extrabold text-5xl md:text-6xl tracking-tight text-brand-ink"
            >
              8 countries.<br />Infinite possibilities.
            </h2>
          </div>
          <Link
            href="/study-abroad"
            className="inline-flex items-center gap-2 text-brand-ink font-medium hover:gap-3 transition-all"
          >
            View all programs <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {countries.map((country) => (
            <motion.div key={country.slug} variants={scaleIn}>
              <Link
                href={`/study-abroad/${country.slug}`}
                className="group relative block rounded-2xl border border-brand-ink/10 overflow-hidden bg-brand-paper hover:border-transparent transition-all duration-300 p-6 h-full min-h-[180px]"
                style={{ '--hover-color': country.color } as React.CSSProperties}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: country.color }}
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <span className="text-4xl block mb-3" role="img" aria-label={country.name + ' flag'}>
                    {country.emoji}
                  </span>
                  <h3 className="font-tight font-bold text-xl text-brand-ink mb-1.5 group-hover:text-brand-ink transition-colors">
                    {country.name}
                  </h3>
                  <p className="text-xs text-brand-ink/50 group-hover:text-brand-ink/70 transition-colors line-clamp-2 leading-relaxed">
                    {country.blurb}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand-ink/40 group-hover:text-brand-ink/70 transition-colors">
                    View programs <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
