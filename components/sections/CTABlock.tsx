'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Button from '@/components/ui/Button';
import { staggerContainer, fadeUp } from '@/lib/motion';
import { Mail, Phone } from 'lucide-react';

export default function CTABlock() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section
      ref={ref}
      className="bg-brand-gold py-24 md:py-32"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-4xl"
        >
          <motion.p variants={fadeUp} className="text-sm font-medium text-brand-ink/60 uppercase tracking-widest mb-6">
            Let&apos;s get started
          </motion.p>
          <motion.h2
            variants={fadeUp}
            id="cta-heading"
            className="font-tight font-extrabold text-6xl md:text-8xl lg:text-9xl tracking-tight text-brand-ink leading-[0.9] mb-10"
          >
            Ready<br />when<br />you are.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-xl text-brand-ink/60 mb-10 max-w-lg leading-relaxed">
            Book your free 45-minute assessment. No pressure, no obligation — just clarity on your best path forward.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 items-center">
            <Button href="/contact" variant="dark" size="lg">
              Book Free Assessment
            </Button>
            <Button href="/study-abroad" variant="ghost" size="lg">
              Explore Programs
            </Button>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-6 text-brand-ink/60">
            <a href="tel:+14312769950" className="flex items-center gap-2 hover:text-brand-ink transition-colors font-medium">
              <Phone size={16} aria-hidden="true" />
              +1 431 276 9950
            </a>
            <a href="mailto:info@avivaconsultants.com" className="flex items-center gap-2 hover:text-brand-ink transition-colors font-medium">
              <Mail size={16} aria-hidden="true" />
              info@avivaconsultants.com
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
