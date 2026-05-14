'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/lib/motion';

interface ComparisonData {
  slug: string;
  name: string;
  emoji: string;
  color: string;
  tuitionUSD: number;
  ielts: number;
  postStudyMonths: number;
}

const compData: ComparisonData[] = [
  { slug: 'canada',    name: 'Canada',  emoji: '🇨🇦', color: '#E05C6F', tuitionUSD: 22000, ielts: 6.5, postStudyMonths: 36 },
  { slug: 'uk',        name: 'UK',      emoji: '🇬🇧', color: '#2EC4B6', tuitionUSD: 24000, ielts: 6.5, postStudyMonths: 24 },
  { slug: 'australia', name: 'Australia',emoji:'🇦🇺', color: '#FFCA28', tuitionUSD: 28000, ielts: 6.5, postStudyMonths: 30 },
  { slug: 'ireland',   name: 'Ireland', emoji: '🇮🇪', color: '#7B5EA7', tuitionUSD: 16000, ielts: 6.0, postStudyMonths: 24 },
  { slug: 'usa',       name: 'USA',     emoji: '🇺🇸', color: '#7B5EA7', tuitionUSD: 38000, ielts: 7.0, postStudyMonths: 36 },
  { slug: 'germany',   name: 'Germany', emoji: '🇩🇪', color: '#E05C6F', tuitionUSD: 4000,  ielts: 6.0, postStudyMonths: 18 },
  { slug: 'malaysia',  name: 'Malaysia',emoji: '🇲🇾', color: '#2EC4B6', tuitionUSD: 9000,  ielts: 5.5, postStudyMonths: 12 },
  { slug: 'turkey',    name: 'Turkey',  emoji: '🇹🇷', color: '#F5A623', tuitionUSD: 5500,  ielts: 5.5, postStudyMonths: 12 },
];

const metrics = [
  { key: 'tuitionUSD' as const,       label: 'Annual Tuition',     unit: 'USD/yr', maxValue: 40000, format: (v: number) => `$${(v / 1000).toFixed(0)}k` },
  { key: 'ielts' as const,            label: 'IELTS Band',          unit: 'band',   maxValue: 9,     format: (v: number) => v.toFixed(1) },
  { key: 'postStudyMonths' as const,  label: 'Post-Study Work',     unit: 'months', maxValue: 36,    format: (v: number) => `${v}mo` },
];

export default function CountryComparison() {
  const [selected, setSelected] = useState<string[]>(['canada', 'uk', 'australia']);

  function toggle(slug: string) {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug]; // FIFO
      return [...prev, slug];
    });
  }

  const selectedData = selected.map((s) => compData.find((c) => c.slug === s)!).filter(Boolean);

  return (
    <section className="py-24 bg-brand-paper" aria-labelledby="compare-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-3">Compare destinations</p>
          <h2 id="compare-heading" className="font-tight font-extrabold text-4xl md:text-5xl tracking-tight text-brand-ink mb-2">
            Side-by-side comparison.
          </h2>
          <p className="text-brand-ink/60">Select up to 3 countries to compare tuition, IELTS, and post-study work rights.</p>
        </div>

        {/* Country selectors */}
        <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label="Select countries to compare">
          {compData.map((c) => {
            const isSelected = selected.includes(c.slug);
            return (
              <button
                key={c.slug}
                onClick={() => toggle(c.slug)}
                aria-pressed={isSelected}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2"
                style={
                  isSelected
                    ? { backgroundColor: c.color, color: '#0D1321', boxShadow: `0 0 0 2px ${c.color}` }
                    : { backgroundColor: 'rgba(13,19,33,0.06)', color: '#0D1321' }
                }
              >
                <span aria-hidden="true">{c.emoji}</span>
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Comparison bars */}
        <AnimatePresence mode="wait">
          {selected.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-brand-ink/40 text-center py-12"
            >
              Select at least one country above to begin comparing.
            </motion.p>
          ) : (
            <motion.div key="chart" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="space-y-10">
                {metrics.map((metric) => (
                  <div key={metric.key}>
                    <div className="flex items-baseline justify-between mb-4">
                      <p className="font-tight font-semibold text-lg text-brand-ink">{metric.label}</p>
                      <p className="text-xs text-brand-ink/40">{metric.unit}</p>
                    </div>
                    <div className="space-y-3">
                      {selectedData.map((country) => {
                        const val = country[metric.key];
                        const pct = (val / metric.maxValue) * 100;
                        return (
                          <div key={country.slug} className="flex items-center gap-4">
                            <div className="w-24 shrink-0 flex items-center gap-2">
                              <span aria-hidden="true">{country.emoji}</span>
                              <span className="text-sm font-medium text-brand-ink/70">{country.name}</span>
                            </div>
                            <div className="flex-1 h-8 bg-brand-ink/5 rounded-full overflow-hidden">
                              <motion.div
                                key={`${country.slug}-${metric.key}-${selected.join(',')}`}
                                className="h-full rounded-full flex items-center justify-end pr-3"
                                style={{ backgroundColor: country.color }}
                                initial={{ width: '0%' }}
                                animate={{ width: `${Math.max(pct, 6)}%` }}
                                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                              >
                                <span className="text-xs font-bold text-brand-ink whitespace-nowrap">
                                  {metric.format(val)}
                                </span>
                              </motion.div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
