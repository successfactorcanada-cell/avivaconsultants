'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/motion';
import { testimonials } from '@/lib/testimonials';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <section
      ref={ref}
      className="py-24 bg-brand-paper"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-14"
        >
          <motion.p variants={fadeUp} className="text-sm font-medium text-brand-ink/50 uppercase tracking-widest mb-3">
            Student stories
          </motion.p>
          <motion.h2
            variants={fadeUp}
            id="testimonials-heading"
            className="font-tight font-extrabold text-5xl md:text-6xl tracking-tight text-brand-ink"
          >
            Real people,<br />real results.
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.article
              key={t.id}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`rounded-2xl border border-brand-ink/8 p-7 flex flex-col gap-5 ${
                i === 0 ? 'lg:col-span-2 bg-brand-teal' :
                i === 3 ? 'bg-brand-midnight text-brand-paper' :
                'bg-brand-paper'
              }`}
            >
              <Quote
                size={24}
                className={i === 3 ? 'text-brand-teal' : 'text-brand-ink/20'}
                aria-hidden="true"
              />
              <blockquote>
                <p className={`text-base leading-relaxed ${i === 3 ? 'text-brand-paper/80' : 'text-brand-ink/80'}`}>
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>
              <footer className="flex items-center gap-3 mt-auto">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold bg-brand-ink/10"
                  aria-hidden="true"
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <cite className={`font-semibold text-sm not-italic ${i === 3 ? 'text-brand-paper' : 'text-brand-ink'}`}>
                    {t.name}
                  </cite>
                  <p className={`text-xs ${i === 3 ? 'text-brand-paper/50' : 'text-brand-ink/50'}`}>
                    {t.program} · {t.emoji} {t.university}
                  </p>
                </div>
              </footer>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
